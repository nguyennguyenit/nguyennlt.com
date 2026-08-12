#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

function fail(message) {
  process.stderr.write(`${message}\n`);
  process.exit(1);
}

function parseArgs(argv) {
  const args = { candidate: null, base: null, json: false };

  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index];
    if (value === "--base") {
      const base = argv[index + 1];
      if (!base || base.startsWith("--")) fail("--base requires a file path");
      args.base = base;
      index += 1;
    } else if (value === "--json") {
      args.json = true;
    } else if (!args.candidate) {
      args.candidate = value;
    } else {
      fail(`Unexpected argument: ${value}`);
    }
  }

  if (!args.candidate) {
    fail("Usage: analyze-article.mjs <candidate> [--base <prior-version>] [--json]");
  }

  return args;
}

function readFile(filePath) {
  const resolved = path.resolve(filePath);
  if (!fs.existsSync(resolved)) fail(`File not found: ${resolved}`);
  if (fs.statSync(resolved).isDirectory()) fail(`Path is a directory: ${resolved}`);
  return { resolved, content: fs.readFileSync(resolved, "utf8") };
}

function splitFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { frontmatter: {}, body: content };

  const frontmatter = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([A-Za-z][A-Za-z0-9_-]*):\s*(.*)$/);
    if (!field) continue;
    frontmatter[field[1]] = field[2].replace(/^(['"])(.*)\1$/, "$2");
  }

  return { frontmatter, body: content.slice(match[0].length) };
}

function removeFencedCode(body) {
  return body.replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1\s*$/gm, "");
}

function words(text) {
  return text.match(/[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu) ?? [];
}

function stripMarkdown(text) {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/[`*_>#|~-]/g, " ");
}

function excerptAround(text, index, radius = 42) {
  const start = Math.max(0, index - radius);
  const end = Math.min(text.length, index + radius);
  return text.slice(start, end).replace(/\s+/g, " ").trim();
}

function analyzeDashPunctuation(proseBody) {
  const withoutUrls = proseBody.replace(/https?:\/\/[^\s)]+/gi, " ");
  const withoutListMarkers = withoutUrls.replace(/^\s*[-*+]\s+/gm, "");
  const emDashMatches = [...withoutListMarkers.matchAll(/—/g)];
  const enDashMatches = [...withoutListMarkers.matchAll(/–/g)];
  const spacedHyphenMatches = [...withoutListMarkers.matchAll(/(?<=\S) - (?=\S)/g)];

  return {
    emDashCount: emDashMatches.length,
    enDashCount: enDashMatches.length,
    spacedHyphenAsDashCount: spacedHyphenMatches.length,
    emDashExcerpts: emDashMatches.slice(0, 5).map((match) => excerptAround(withoutListMarkers, match.index)),
    spacedHyphenExcerpts: spacedHyphenMatches
      .slice(0, 5)
      .map((match) => excerptAround(withoutListMarkers, match.index)),
  };
}

function analyzeQuotePunctuation(proseBody) {
  const withoutCode = proseBody.replace(/`[^`]*`/g, " ");
  const withoutLinkTargets = withoutCode.replace(/\]\([^)]*\)/g, "]");
  const withoutUrls = withoutLinkTargets.replace(/https?:\/\/[^\s)]+/gi, " ");
  const curlyOpen = [...withoutUrls.matchAll(/“/g)];
  const curlyClose = [...withoutUrls.matchAll(/”/g)];
  const straight = [...withoutUrls.matchAll(/"/g)];
  const curlySpans = [...withoutUrls.matchAll(/“([^”]*)”/g)].map((match) => match[1].trim());
  const straightSpans = [...withoutUrls.matchAll(/"([^"]*)"/g)].map((match) => match[1].trim());
  const spans = [...curlySpans, ...straightSpans].filter(Boolean);
  const shortQuotedTerms = spans.filter((span) => {
    const spanWords = words(span);
    return spanWords.length > 0 && spanWords.length <= 3;
  });
  const unpaired = curlyOpen.length !== curlyClose.length || straight.length % 2 !== 0;

  return {
    quotedSpanCount: spans.length,
    shortQuotedTermCount: shortQuotedTerms.length,
    curlyQuoteCount: curlyOpen.length + curlyClose.length,
    straightQuoteCount: straight.length,
    unpaired,
    mixedStyles: curlyOpen.length + curlyClose.length > 0 && straight.length > 0,
    shortQuotedExcerpts: shortQuotedTerms.slice(0, 5),
  };
}

function analyze(file) {
  const { frontmatter, body } = splitFrontmatter(file.content);
  const proseBody = removeFencedCode(body);
  const headings = [];
  const headingCounts = { h1: 0, h2: 0, h3: 0, h4: 0, h5: 0, h6: 0 };

  for (const match of proseBody.matchAll(/^(#{1,6})\s+(.+?)\s*#*$/gm)) {
    const level = match[1].length;
    const text = match[2].trim();
    headings.push({ level, text });
    headingCounts[`h${level}`] += 1;
  }

  const headingJumps = [];
  for (let index = 1; index < headings.length; index += 1) {
    if (headings[index].level > headings[index - 1].level + 1) {
      headingJumps.push({ from: headings[index - 1], to: headings[index] });
    }
  }

  const normalizedHeadings = new Map();
  for (const heading of headings) {
    const key = heading.text.toLocaleLowerCase("vi");
    normalizedHeadings.set(key, (normalizedHeadings.get(key) ?? 0) + 1);
  }
  const duplicateHeadings = [...normalizedHeadings.entries()]
    .filter(([, count]) => count > 1)
    .map(([text, count]) => ({ text, count }));

  const images = [...proseBody.matchAll(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/g)]
    .map((match) => ({ alt: match[1].trim(), target: match[2] }));
  const markdownWithoutImages = proseBody.replace(/!\[[^\]]*\]\([^)]*\)/g, "");
  const links = [...markdownWithoutImages.matchAll(/\[([^\]]+)\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/g)]
    .map((match) => ({ text: match[1].trim(), target: match[2] }));
  const externalLinks = links.filter((link) => /^https?:\/\//i.test(link.target));
  const internalLinks = links.filter((link) => /^(\/|#|\.\.?\/)/.test(link.target));

  const paragraphs = proseBody
    .split(/\r?\n\s*\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .filter((paragraph) => !/^(#{1,6}\s|[-*+]\s|\d+\.\s|\||>|!\[)/.test(paragraph));
  const paragraphMetrics = paragraphs.map((paragraph, index) => {
    const plain = stripMarkdown(paragraph).replace(/\s+/g, " ").trim();
    return { index: index + 1, words: words(plain).length, preview: plain.slice(0, 100) };
  });
  const longParagraphs = paragraphMetrics.filter((paragraph) => paragraph.words >= 120);
  const prose = stripMarkdown(proseBody);
  const wordCount = words(prose).length;
  const tableRows = (proseBody.match(/^\|.*\|\s*$/gm) ?? []).length;
  const listItems = (proseBody.match(/^\s*(?:[-*+] |\d+\. )/gm) ?? []).length;
  const dashPunctuation = analyzeDashPunctuation(proseBody);
  const quotePunctuation = analyzeQuotePunctuation(proseBody);
  const warnings = [];

  if (headingCounts.h1 > 1) warnings.push("More than one Markdown H1");
  if (headingJumps.length > 0) warnings.push("Heading level jump detected");
  if (headingCounts.h2 >= 8 && headingCounts.h3 === 0) {
    warnings.push("Flat hierarchy: at least 8 H2 headings and no H3 headings");
  }
  if (duplicateHeadings.length > 0) warnings.push("Duplicate heading text detected");
  if (images.some((image) => image.alt.length === 0)) warnings.push("Image with empty alt text detected");
  if (longParagraphs.length > 0) warnings.push("Paragraph with at least 120 words detected");
  if (dashPunctuation.emDashCount > 0) {
    warnings.push(`Em dash (—) detected ${dashPunctuation.emDashCount} time(s) in Vietnamese prose`);
  }
  if (dashPunctuation.emDashCount + dashPunctuation.spacedHyphenAsDashCount >= 3) {
    warnings.push("Repeated dash-as-pause punctuation detected");
  }
  if (quotePunctuation.unpaired) warnings.push("Unpaired quotation marks detected");
  if (quotePunctuation.mixedStyles) {
    warnings.push("Mixed straight and curly quotation marks detected");
  }
  if (quotePunctuation.shortQuotedTermCount >= 5) {
    warnings.push(
      `Repeated short quoted labels detected (${quotePunctuation.shortQuotedTermCount})`,
    );
  }

  return {
    path: file.resolved,
    frontmatter: {
      title: frontmatter.title ?? null,
      titleCharacters: frontmatter.title?.length ?? null,
      description: frontmatter.description ?? null,
      descriptionCharacters: frontmatter.description?.length ?? null,
      pubDatetime: frontmatter.pubDatetime ?? null,
      modDatetime: frontmatter.modDatetime ?? null,
      draft: frontmatter.draft ?? null,
      author: frontmatter.author ?? null,
      lang: frontmatter.lang ?? null,
    },
    wordCount,
    paragraphs: paragraphMetrics.length,
    longestParagraphWords: Math.max(0, ...paragraphMetrics.map((paragraph) => paragraph.words)),
    longParagraphs,
    headingCounts,
    headings,
    headingJumps,
    duplicateHeadings,
    images: images.length,
    imagesMissingAlt: images.filter((image) => image.alt.length === 0).length,
    internalLinks: internalLinks.length,
    externalLinks: externalLinks.length,
    tableRows,
    listItems,
    dashPunctuation,
    quotePunctuation,
    warnings,
  };
}

function delta(candidate, base) {
  if (!base) return null;
  const numericFields = [
    "wordCount",
    "paragraphs",
    "images",
    "internalLinks",
    "externalLinks",
    "tableRows",
    "listItems",
  ];
  const dashFields = ["emDashCount", "enDashCount", "spacedHyphenAsDashCount"];
  const quoteFields = ["quotedSpanCount", "shortQuotedTermCount", "curlyQuoteCount", "straightQuoteCount"];
  const result = {};

  for (const field of numericFields) {
    const difference = candidate[field] - base[field];
    result[field] = {
      base: base[field],
      candidate: candidate[field],
      difference,
      percent: base[field] === 0 ? null : Number(((difference / base[field]) * 100).toFixed(1)),
    };
  }

  result.dashPunctuation = {};
  for (const field of dashFields) {
    const baseValue = base.dashPunctuation[field];
    const candidateValue = candidate.dashPunctuation[field];
    const difference = candidateValue - baseValue;
    result.dashPunctuation[field] = {
      base: baseValue,
      candidate: candidateValue,
      difference,
      percent: baseValue === 0 ? null : Number(((difference / baseValue) * 100).toFixed(1)),
    };
  }

  result.quotePunctuation = {};
  for (const field of quoteFields) {
    const baseValue = base.quotePunctuation[field];
    const candidateValue = candidate.quotePunctuation[field];
    const difference = candidateValue - baseValue;
    result.quotePunctuation[field] = {
      base: baseValue,
      candidate: candidateValue,
      difference,
      percent: baseValue === 0 ? null : Number(((difference / baseValue) * 100).toFixed(1)),
    };
  }

  result.headingCounts = {};
  for (const level of Object.keys(candidate.headingCounts)) {
    result.headingCounts[level] = {
      base: base.headingCounts[level],
      candidate: candidate.headingCounts[level],
      difference: candidate.headingCounts[level] - base.headingCounts[level],
    };
  }

  return result;
}

function formatChange(change) {
  const sign = change.difference > 0 ? "+" : "";
  const percent = change.percent === null ? "n/a" : `${change.percent > 0 ? "+" : ""}${change.percent}%`;
  return `${change.base} -> ${change.candidate} (${sign}${change.difference}; ${percent})`;
}

function renderMarkdown(report) {
  const { candidate, base, comparison } = report;
  const lines = [
    "# Article structure report",
    "",
    `- Candidate: ${candidate.path}`,
    `- Words: ${candidate.wordCount}`,
    `- Paragraphs: ${candidate.paragraphs} (longest: ${candidate.longestParagraphWords} words)`,
    `- Headings: ${Object.entries(candidate.headingCounts).map(([level, count]) => `${level.toUpperCase()}=${count}`).join(", ")}`,
    `- Images: ${candidate.images} (missing alt: ${candidate.imagesMissingAlt})`,
    `- Links: internal=${candidate.internalLinks}, external=${candidate.externalLinks}`,
    `- Table rows: ${candidate.tableRows}; list items: ${candidate.listItems}`,
    `- Dash punctuation: em=${candidate.dashPunctuation.emDashCount}, en=${candidate.dashPunctuation.enDashCount}, spaced hyphen-as-dash=${candidate.dashPunctuation.spacedHyphenAsDashCount}`,
    `- Quote punctuation: spans=${candidate.quotePunctuation.quotedSpanCount}, short labels=${candidate.quotePunctuation.shortQuotedTermCount}, unpaired=${candidate.quotePunctuation.unpaired}, mixed styles=${candidate.quotePunctuation.mixedStyles}`,
  ];

  if (candidate.frontmatter.title !== null) {
    lines.push(`- Title characters: ${candidate.frontmatter.titleCharacters}`);
  }
  if (candidate.frontmatter.description !== null) {
    lines.push(`- Description characters: ${candidate.frontmatter.descriptionCharacters}`);
  }

  if (base && comparison) {
    lines.push("", "## Before/after delta", "", `- Base: ${base.path}`);
    for (const field of ["wordCount", "paragraphs", "images", "internalLinks", "externalLinks", "tableRows", "listItems"]) {
      lines.push(`- ${field}: ${formatChange(comparison[field])}`);
    }
    lines.push(
      `- Headings: ${Object.entries(comparison.headingCounts)
        .map(([level, change]) => `${level.toUpperCase()} ${change.base}->${change.candidate} (${change.difference >= 0 ? "+" : ""}${change.difference})`)
        .join(", ")}`,
    );
    lines.push(
      `- Dash punctuation: em ${formatChange(comparison.dashPunctuation.emDashCount)}; en ${formatChange(comparison.dashPunctuation.enDashCount)}; spaced hyphen-as-dash ${formatChange(comparison.dashPunctuation.spacedHyphenAsDashCount)}`,
    );
    lines.push(
      `- Quote punctuation: spans ${formatChange(comparison.quotePunctuation.quotedSpanCount)}; short labels ${formatChange(comparison.quotePunctuation.shortQuotedTermCount)}`,
    );
  }

  lines.push("", "## Review signals", "");
  if (candidate.warnings.length === 0) {
    lines.push("- None. Metrics still require editorial judgment.");
  } else {
    for (const warning of candidate.warnings) lines.push(`- ${warning}`);
  }

  if (candidate.longParagraphs.length > 0) {
    lines.push("", "## Long paragraphs", "");
    for (const paragraph of candidate.longParagraphs) {
      lines.push(`- Paragraph ${paragraph.index}: ${paragraph.words} words. ${paragraph.preview}`);
    }
  }

  const dashExcerpts = [
    ...candidate.dashPunctuation.emDashExcerpts.map((excerpt) => `em dash: ${excerpt}`),
    ...candidate.dashPunctuation.spacedHyphenExcerpts.map((excerpt) => `spaced hyphen: ${excerpt}`),
  ];
  if (dashExcerpts.length > 0) {
    lines.push("", "## Dash punctuation excerpts", "");
    for (const excerpt of dashExcerpts) lines.push(`- ${excerpt}`);
  }

  if (candidate.quotePunctuation.shortQuotedExcerpts.length > 0) {
    lines.push("", "## Short quoted labels", "");
    for (const excerpt of candidate.quotePunctuation.shortQuotedExcerpts) {
      lines.push(`- "${excerpt}"`);
    }
  }

  return `${lines.join("\n")}\n`;
}

const args = parseArgs(process.argv.slice(2));
const candidate = analyze(readFile(args.candidate));
const base = args.base ? analyze(readFile(args.base)) : null;
const report = { candidate, base, comparison: delta(candidate, base) };

process.stdout.write(args.json ? `${JSON.stringify(report, null, 2)}\n` : renderMarkdown(report));
