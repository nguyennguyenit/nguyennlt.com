#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { findSitePack, sitePath } from "../../blog-write/scripts/lib/site-pack.mjs";
import { loadCoreLexicon, loadLexicon as loadLayeredLexicon } from "../../blog-write/scripts/lib/editorial-terminology.mjs";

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

function isSapoParagraph(block) {
  if (!block) return false;
  if (/^(#{1,6}\s|(?:>[ \t]*)+|!\[|[-*+]\s|\d+\.\s)/.test(block)) return false;
  const trimmed = block.trim();
  if (/^_[^_\n]+_$/.test(trimmed) || /^\*[^*\n]+\*$/.test(trimmed)) return false;
  return true;
}

function isMarkdownImageBlock(block) {
  return /^!\[[^\]]*\]\([^)]+\)/.test(block) || /^<img\b/i.test(block);
}

function imageDensityRange(wordCount) {
  const min = wordCount < 500 ? 1 : Math.max(1, Math.round(wordCount / 600));
  const target = Math.max(min, Math.round(wordCount / 550));
  return { min, target };
}

function analyzeImageRhythm(body, wordCount, imageCount, leadQuote) {
  const blocks = body
    .trimStart()
    .split(/\r?\n(?:[ \t]*\r?\n)+/)
    .map((block) => block.trim())
    .filter(Boolean);

  const placementIssues = [];
  let seenCallout = false;
  let seenSapo = false;
  let seenFirstH2 = false;
  let lastHeading = null;
  let proseSinceHeading = false;
  let imageIndex = 0;
  let imagesBeforeFirstH2 = 0;

  for (const block of blocks) {
    if (!seenCallout && leadQuote.test(block)) {
      seenCallout = true;
      continue;
    }
    const h2 = block.match(/^##(?!#)\s+(.+)/);
    if (h2) {
      seenFirstH2 = true;
      lastHeading = { level: 2, text: h2[1].trim() };
      proseSinceHeading = false;
      continue;
    }
    const h3 = block.match(/^###\s+(.+)/);
    if (h3) {
      lastHeading = { level: 3, text: h3[1].trim() };
      proseSinceHeading = false;
      continue;
    }
    if (isMarkdownImageBlock(block)) {
      imageIndex += 1;
      if (!seenFirstH2) {
        if (!seenSapo) {
          placementIssues.push(
            seenCallout
              ? `image ${imageIndex} sits before the sapo; a lead image belongs after the opening text`
              : `image ${imageIndex} sits before the opening text`,
          );
        } else {
          imagesBeforeFirstH2 += 1;
          if (imagesBeforeFirstH2 > 1) {
            placementIssues.push(
              `image ${imageIndex} is a second lead image before the first H2`,
            );
          }
        }
      } else if (!lastHeading) {
        placementIssues.push(`image ${imageIndex} has no owning H2 or H3`);
      } else if (!proseSinceHeading) {
        const level = lastHeading.level === 2 ? "H2" : "H3";
        placementIssues.push(
          `image ${imageIndex} follows ${level} “${lastHeading.text}” with no intro prose`,
        );
      }
      continue;
    }
    if (!seenFirstH2 && isSapoParagraph(block)) seenSapo = true;
    if (isSapoParagraph(block)) proseSinceHeading = true;
  }

  if (imageCount > 0 && imagesBeforeFirstH2 === 0) {
    placementIssues.push("no lead image between the opening text and the first H2");
  }

  const density = imageDensityRange(wordCount);
  const densityIssue =
    imageCount > 0 && imageCount < density.min
      ? `${imageCount} image(s) for ${wordCount} words, fewer than the usual pace of about one per 600 words (not a quota; judge whether a section needs one)`
      : null;

  return {
    ...density,
    wordCount,
    imageCount,
    imagesBeforeFirstH2,
    placementIssues,
    densityIssue,
  };
}

function analyzeH2H3Bridges(body) {
  const lines = body.split(/\r?\n/);
  const missing = [];

  for (let index = 0; index < lines.length; index += 1) {
    const heading = lines[index].match(/^##(?!#)\s+(.+?)\s*$/);
    if (!heading) continue;

    const between = [];
    let firstH3 = null;
    for (let cursor = index + 1; cursor < lines.length; cursor += 1) {
      const line = lines[cursor];
      if (/^##(?!#)\s+/.test(line)) break;
      if (/^###\s+/.test(line)) {
        firstH3 = line.replace(/^###\s+/, "").trim();
        break;
      }
      between.push(line);
    }

    if (!firstH3) continue;
    const blocks = between
      .join("\n")
      .split(/\r?\n(?:[ \t]*\r?\n)+/)
      .map((block) => block.trim())
      .filter(Boolean);
    if (!blocks.some(isSapoParagraph)) missing.push(heading[1].trim());
  }

  return missing;
}

function isFaqH2(text, siteFaqHeading) {
  const normalized = text
    .toLocaleLowerCase("vi")
    .replace(/[:：].*$/, "")
    .trim();
  if (siteFaqHeading && normalized === siteFaqHeading.toLocaleLowerCase("vi")) return true;
  return /^(câu hỏi thường gặp|những câu hỏi thường gặp|faq)$/i.test(normalized);
}

function looksLikeLaGiExplainer(frontmatter, filePath) {
  const title = String(frontmatter.title ?? "");
  const slugBits = path.basename(filePath, path.extname(filePath));
  return /là gì/i.test(title) || /(?:^|-)la-gi(?:-|$)/i.test(slugBits);
}

function analyzeCloseAndFaq(headings, frontmatter, filePath, siteFaqHeading) {
  const h2s = headings.filter((heading) => heading.level === 2);
  const lastH2 = h2s.at(-1)?.text ?? null;
  const faqH2s = h2s.filter((heading) => isFaqH2(heading.text, siteFaqHeading)).map((heading) => heading.text);
  return {
    lastH2,
    faqH2s,
    lastH2IsFaq: lastH2 != null && isFaqH2(lastH2, siteFaqHeading),
    hasFaqH2: faqH2s.length > 0,
    terminologyExplainer: looksLikeLaGiExplainer(frontmatter, filePath),
  };
}

const DEFAULT_LEAD_LABELS = ["Trả lời nhanh", "Tóm tắt ngắn"];

/** Lead-answer label and FAQ heading named in the site contract (`.editorial/site.md`); defaults when absent. */
function loadSiteContract() {
  const packDir = findSitePack();
  const file = packDir ? sitePath(packDir, "contract") : null;
  const text = file && fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  const cleanLabel = (raw) => raw.replace(/^[>\s]*/, "").replace(/^\*\*|\*\*$/g, "").replace(/:\s*(\*\*)?$/, "").replace(/\*\*$/, "").trim();
  const lead = text.match(/^\s*-\s*Lead-answer(?: callout)? label:\s*`([^`]+)`/im)?.[1];
  const faq = text.match(/^\s*-\s*FAQ heading:\s*`([^`]+)`/im)?.[1];
  const leadLabels = lead ? [cleanLabel(lead)].filter(Boolean) : [];
  return {
    leadLabels: leadLabels.length > 0 ? leadLabels : DEFAULT_LEAD_LABELS,
    faqHeading: faq ? faq.replace(/^#+\s*/, "").trim() : null,
  };
}

function leadLabelPatterns(labels) {
  const alternatives = labels.map(escapeRegExp).join("|");
  return {
    first: new RegExp(`^(?:>[ \\t]*)+\\*\\*(?:${alternatives}):\\*\\*`),
    anywhere: new RegExp(`\\*\\*(?:${alternatives}):\\*\\*`),
  };
}

function loadIdentityVoice() {
  const packDir = findSitePack();
  const file = packDir ? sitePath(packDir, "identity") : null;
  if (!file || !fs.existsSync(file)) return { writer: null, reader: null };
  const text = fs.readFileSync(file, "utf8");
  const writer = text.match(/^\s*writer:\s*['"]?([^\s'"]+)/m)?.[1] ?? null;
  const reader = text.match(/^\s*reader:\s*['"]?([^\s'"]+)/m)?.[1] ?? null;
  return { writer, reader };
}

function pronounCount(text, pronoun) {
  if (!pronoun) return 0;
  const pattern = new RegExp(`\\b${escapeRegExp(pronoun)}\\b`, "gi");
  return [...text.matchAll(pattern)].length;
}

function inviteeMatchesSpeaker(invitee, writer) {
  const cleaned = String(invitee ?? "").replace(/\s+/g, " ").trim();
  if (!cleaned) return false;
  if (/^(mình|bạn|chúng ta|ta)$/i.test(cleaned)) return true;
  if (writer && cleaned.toLowerCase() === String(writer).toLowerCase()) return true;
  return false;
}

function collectForeignBrandInvites(text, writer) {
  const found = [];
  for (const match of String(text ?? "").matchAll(/cùng\s+(.+?)\s+tìm hiểu/gi)) {
    const invitee = (match[1] ?? "").replace(/\s+/g, " ").trim();
    if (!inviteeMatchesSpeaker(invitee, writer)) found.push(invitee);
  }
  return found;
}

function analyzeOpeningSummary(body, writer, leadPatterns) {
  const blocks = body
    .trimStart()
    .split(/\r?\n(?:[ \t]*\r?\n)+/)
    .map((block) => block.trim())
    .filter(Boolean);
  const firstBlock = blocks[0] ?? "";
  const present = leadPatterns.first.test(firstBlock);
  const labelAnywhere = leadPatterns.anywhere.test(body);
  const beforeFirstHeading = body.split(/^##\s+/m)[0] ?? body;
  const preHeadingBlocks = beforeFirstHeading
    .trimStart()
    .split(/\r?\n(?:[ \t]*\r?\n)+/)
    .map((block) => block.trim())
    .filter(Boolean);
  const sapoStart = present ? 1 : 0;
  const sapoParagraphs = preHeadingBlocks.slice(sapoStart).filter(isSapoParagraph);
  const lastSapo = sapoParagraphs.at(-1) ?? "";
  const sapoText = sapoParagraphs.join("\n");
  const sapoBrandCta = collectForeignBrandInvites(sapoText, writer).length > 0;
  const sapoOutlineDump = /trong bài này bạn sẽ/i.test(sapoText);
  const sapoTocHandoff =
    /phần dưới|rồi lần lượt|từ việc .+ tới .+ và /i.test(sapoText);
  const sapoRepeatedBai = /bài này[\s\S]*bài viết dưới đây/i.test(lastSapo);
  const sapoAudienceAnnounce =
    /dành cho người không làm kỹ thuật|mình viết cho người|bạn không cần (?:biết|đọc) (?:cấu hình|code)|không cần đọc code|không cần biết cấu hình/i.test(
      sapoText,
    );
  const sapoEpochCliche = /trong kỷ nguyên số|tốc độ và sự chính xác/i.test(
    sapoText,
  );
  const headingAsSummary = [
    ...body.matchAll(/^(#{2,3})\s+(.+?)\s*#*$/gm),
  ]
    .map((match) => match[2].trim())
    .filter((text) =>
      /^(tóm tắt(?: ngắn| nhanh)?|câu trả lời ngắn|trả lời nhanh|tl;?dr|quick summary)\b/i.test(
        text,
      ),
    );
  return {
    present,
    misplaced: !present && labelAnywhere,
    sapoParagraphCount: sapoParagraphs.length,
    sapoBrandCta,
    sapoOutlineDump,
    sapoTocHandoff,
    sapoRepeatedBai,
    sapoAudienceAnnounce,
    sapoEpochCliche,
    headingAsSummary,
    preview: firstBlock.slice(0, 160),
  };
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

function listItemStartLetter(itemText) {
  let text = itemText.trim();
  if (/^(`|https?:\/\/|#)/.test(text)) return null;
  while (/^(\*\*|__|\*|_|~~)/.test(text)) {
    text = text.replace(/^(\*\*|__|\*|_|~~)/, "");
  }
  const link = text.match(/^\[([^\]]+)\]\([^)]*\)/);
  if (link) text = `${link[1]}${text.slice(link[0].length)}`;
  text = text.replace(/^\[/, "").trim();
  const letter = text.match(/^\p{L}/u);
  return letter ? letter[0] : null;
}

function isLowercaseLetter(letter) {
  return letter === letter.toLocaleLowerCase("vi") && letter !== letter.toLocaleUpperCase("vi");
}

function analyzeListPunctuation(proseBody) {
  const hyphen = [...proseBody.matchAll(/^\s*- /gm)];
  const asterisk = [...proseBody.matchAll(/^\s*\* /gm)];
  const plus = [...proseBody.matchAll(/^\s*\+ /gm)];
  const enDashMarker = [...proseBody.matchAll(/^\s*– /gm)];
  const emDashMarker = [...proseBody.matchAll(/^\s*— /gm)];
  const bulletMarker = [...proseBody.matchAll(/^\s*[•●◦▪]\s+/gm)];
  const numbered = [...proseBody.matchAll(/^\s*\d+\. /gm)];
  const unorderedMarkerTypes = [
    hyphen.length > 0,
    asterisk.length > 0,
    plus.length > 0,
    enDashMarker.length > 0,
    emDashMarker.length > 0,
    bulletMarker.length > 0,
  ].filter(Boolean).length;
  const listItemLines = [
    ...proseBody.matchAll(/^\s*(?:[-*+] |[–—] |\d+\. )(.*)$/gm),
  ];
  const itemsWithEmDash = listItemLines.filter((match) => match[1].includes("—"));
  const boldLabelEmDash = [
    ...proseBody.matchAll(/^\s*[-*+]\s+\*\*[^*]+\*\*\s*—/gm),
  ];
  const lowercaseItems = listItemLines.filter((match) => {
    const letter = listItemStartLetter(match[1]);
    return letter !== null && isLowercaseLetter(letter);
  });

  return {
    hyphenMarkerCount: hyphen.length,
    asteriskMarkerCount: asterisk.length,
    plusMarkerCount: plus.length,
    enDashMarkerCount: enDashMarker.length,
    emDashMarkerCount: emDashMarker.length,
    bulletMarkerCount: bulletMarker.length,
    bulletCharCount: (proseBody.match(/[•●◦▪]/g) ?? []).length,
    numberedCount: numbered.length,
    mixedUnorderedMarkers: unorderedMarkerTypes > 1,
    typographicListMarkers: enDashMarker.length + emDashMarker.length + bulletMarker.length,
    listItemsWithEmDashCount: itemsWithEmDash.length,
    boldLabelEmDashCount: boldLabelEmDash.length,
    lowercaseListItemCount: lowercaseItems.length,
    boldLabelEmDashExcerpts: boldLabelEmDash
      .slice(0, 5)
      .map((match) => match[0].replace(/\s+/g, " ").trim()),
    lowercaseListItemExcerpts: lowercaseItems
      .slice(0, 5)
      .map((match) => match[0].replace(/\s+/g, " ").trim()),
  };
}

function analyzeSentencePunctuation(proseBody) {
  const withoutImages = proseBody.replace(/!\[[^\]]*\]\([^)]*\)/g, " ");
  const withoutCode = withoutImages.replace(/`[^`]*`/g, " ");
  const withoutUrls = withoutCode.replace(/https?:\/\/[^\s)]+/gi, " ");
  const stackedQuestion = [...withoutUrls.matchAll(/\?{2,}/g)];
  const stackedExclamation = [...withoutUrls.matchAll(/!{2,}/g)];
  const questionExclamation = [...withoutUrls.matchAll(/\?!|!\?/g)];
  const longEllipsis = [...withoutUrls.matchAll(/\.{4,}|…{2,}/g)];
  const ellipsisChar = [...withoutUrls.matchAll(/…/g)];
  const threeDots = [...withoutUrls.matchAll(/(?<!\.)\.{3}(?!\.)/g)];
  const ellipsisExcerpts = [...withoutUrls.matchAll(/…|(?<!\.)\.{3}(?!\.)/g)]
    .slice(0, 5)
    .map((match) => excerptAround(withoutUrls, match.index));
  const exclamationExcerpts = [...withoutUrls.matchAll(/!/g)]
    .slice(0, 5)
    .map((match) => excerptAround(withoutUrls, match.index));
  const commaThi = [...withoutUrls.matchAll(/,\s+thì(?![\p{L}\p{M}])/giu)];
  const commaVa = [...withoutUrls.matchAll(/,\s+và(?![\p{L}\p{M}])/giu)];
  const periodVa = [...withoutUrls.matchAll(/[.?!]\s+Và(?![\p{L}\p{M}])/gu)];
  const conjunctionStackExcerpts = [...commaThi, ...commaVa, ...periodVa]
    .sort((left, right) => (left.index ?? 0) - (right.index ?? 0))
    .slice(0, 5)
    .map((match) => excerptAround(withoutUrls, match.index));

  return {
    semicolonCount: (withoutUrls.match(/;/g) ?? []).length,
    questionCount: (withoutUrls.match(/\?/g) ?? []).length,
    exclamationCount: (withoutUrls.match(/!/g) ?? []).length,
    ellipsisCount: ellipsisChar.length + threeDots.length,
    stackedQuestionCount: stackedQuestion.length,
    stackedExclamationCount: stackedExclamation.length,
    questionExclamationCount: questionExclamation.length,
    longEllipsisCount: longEllipsis.length,
    ellipsisExcerpts,
    exclamationExcerpts,
    spacedSlashCount: (withoutUrls.match(/ \//g) ?? []).length,
    slashStackCount: (withoutUrls.match(/(?<![/\p{L}])\p{L}+(?:\/\p{L}+){3,}(?![/\p{L}])/gu) ?? []).length,
    commaThiCount: commaThi.length,
    commaVaCount: commaVa.length,
    periodVaCount: periodVa.length,
    conjunctionStackCount: commaThi.length + commaVa.length + periodVa.length,
    conjunctionStackExcerpts,
  };
}

const VIETNAMESE_CHAR =
  /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬÈÉẺẼẸÊỀẾỂỄỆÌÍỈĨỊÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢÙÚỦŨỤƯỪỨỬỮỰỲÝỶỸỴĐ]/;

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

let lexiconCache = null;

/** Core + site terms; an invalid site layer falls back to the core lexicon and says so, never to nothing. */
function loadLexicon() {
  if (lexiconCache) return lexiconCache;
  try {
    lexiconCache = loadLayeredLexicon();
  } catch (error) {
    process.stderr.write(`WARNING site terminology ignored: ${error.message}\n`);
    lexiconCache = loadCoreLexicon();
  }
  return lexiconCache;
}

function falseFriendMatchersFromLexicon(lexicon) {
  const matchers = [];
  for (const term of lexicon.terms ?? []) {
    const englishForms = term.english?.length ? term.english : [term.workingTerm];
    for (const english of englishForms ?? []) {
      if (!english) continue;
      const plural = /^[A-Za-z]+$/.test(english) ? "(?:s)?" : "";
      for (const friend of term.falseFriends ?? []) {
        matchers.push({
          pattern: new RegExp(
            `\\b${escapeRegExp(english)}${plural}\\s*\\(\\s*${escapeRegExp(friend)}`,
            "gi",
          ),
          label: `${english} (${friend})`,
        });
      }
    }
  }
  return matchers;
}

function analyzeTerminology(proseBody) {
  const withoutUrls = proseBody.replace(/https?:\/\/[^\s)]+/g, " ");
  const falseFriendExcerpts = [];

  for (const item of falseFriendMatchersFromLexicon(loadLexicon())) {
    for (const match of withoutUrls.matchAll(item.pattern)) {
      falseFriendExcerpts.push(`${item.label}: ${excerptAround(withoutUrls, match.index)}`);
    }
  }

  const glossPattern =
    /\b([A-Za-z][A-Za-z0-9]+(?:[ /-]+[A-Za-z][A-Za-z0-9]+){0,4})\s*\(([^)]{2,60})\)/g;
  const glossCounts = new Map();
  const glossExcerpts = new Map();

  for (const match of withoutUrls.matchAll(glossPattern)) {
    const english = match[1].trim();
    const gloss = match[2].trim();
    if (!VIETNAMESE_CHAR.test(gloss)) continue;
    const key = `${english.toLocaleLowerCase("en")}|${gloss.toLocaleLowerCase("vi")}`;
    glossCounts.set(key, (glossCounts.get(key) ?? 0) + 1);
    if (!glossExcerpts.has(key)) {
      glossExcerpts.set(key, excerptAround(withoutUrls, match.index));
    }
  }

  const repeatedGlosses = [...glossCounts.entries()]
    .filter(([, count]) => count >= 2)
    .map(([key, count]) => {
      const [english, gloss] = key.split("|");
      return { english, gloss, count, excerpt: glossExcerpts.get(key) };
    });

  return {
    falseFriendGlossCount: falseFriendExcerpts.length,
    falseFriendGlossExcerpts: falseFriendExcerpts.slice(0, 5),
    repeatedGlossPairCount: repeatedGlosses.length,
    repeatedGlossExcerpts: repeatedGlosses.slice(0, 5).map(
      (item) => `${item.english} (${item.gloss}) ×${item.count}: ${item.excerpt}`,
    ),
  };
}

function analyzeVoiceProxies(proseBody, voice) {
  const withoutCode = proseBody.replace(/`[^`]*`/g, " ");
  const withoutUrls = withoutCode.replace(/https?:\/\/[^\s)]+/gi, " ");
  const writer = voice?.writer ?? null;
  const reader = voice?.reader ?? null;
  const writerCount = pronounCount(withoutUrls, writer);
  const readerCount = pronounCount(withoutUrls, reader);
  const minhMatches = [...withoutUrls.matchAll(/\bmình\b/gi)];
  const banMatches = [...withoutUrls.matchAll(/\bbạn\b/gi)];
  const theaterMatchers = [
    ["Sếp hỏi giữa buổi họp", /sếp hỏi giữa buổi họp/gi],
    ["công ty mình", /công ty mình/gi],
    ["bên kỹ thuật", /bên kỹ thuật/gi],
    ["đội nền tảng của công ty", /đội nền tảng của công ty/gi],
  ];
  const companyTheaterExcerpts = [];
  for (const [label, pattern] of theaterMatchers) {
    for (const match of withoutUrls.matchAll(pattern)) {
      companyTheaterExcerpts.push(`${label}: ${excerptAround(withoutUrls, match.index)}`);
    }
  }
  const brandCtaMatches = collectForeignBrandInvites(withoutUrls, writer);
  const unglossedInitialisms = [];
  for (const term of loadLexicon().terms ?? []) {
    if (term.bucket !== "keep-english") continue;
    const working = String(term.workingTerm ?? "");
    if (!/^[A-Z]{2,6}$/.test(working)) continue;
    const pattern = new RegExp(`\\b${escapeRegExp(working)}\\b`);
    const match = pattern.exec(withoutUrls);
    if (!match) continue;
    const after = withoutUrls.slice(match.index + match[0].length, match.index + match[0].length + 80);
    if (/^\s*\(/.test(after) || /^\s*,\s*tức\b/i.test(after)) continue;
    unglossedInitialisms.push(working);
  }

  return {
    writer,
    reader,
    writerCount,
    readerCount,
    minhCount: minhMatches.length,
    banCount: banMatches.length,
    companyTheaterCount: companyTheaterExcerpts.length,
    companyTheaterExcerpts: companyTheaterExcerpts.slice(0, 5),
    brandCtaCount: brandCtaMatches.length,
    unglossedInitialisms,
    unglossedInitialismCount: unglossedInitialisms.length,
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
  const linkTargetCounts = new Map();
  for (const link of links) linkTargetCounts.set(link.target, (linkTargetCounts.get(link.target) ?? 0) + 1);
  const repeatedLinkTargets = [...linkTargetCounts.entries()]
    .filter(([, count]) => count >= 3)
    .map(([target, count]) => ({ target, count }));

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
  const listPunctuation = analyzeListPunctuation(proseBody);
  const sentencePunctuation = analyzeSentencePunctuation(proseBody);
  const terminology = analyzeTerminology(proseBody);
  const identityVoice = loadIdentityVoice();
  const siteContract = loadSiteContract();
  const leadPatterns = leadLabelPatterns(siteContract.leadLabels);
  const leadLabel = siteContract.leadLabels[0];
  const openingSummary = analyzeOpeningSummary(proseBody, identityVoice.writer, leadPatterns);
  const voiceProxies = analyzeVoiceProxies(proseBody, identityVoice);
  const missingH2H3Bridges = analyzeH2H3Bridges(proseBody);
  const imageRhythm = analyzeImageRhythm(proseBody, wordCount, images.length, leadPatterns.first);
  const closeAndFaq = analyzeCloseAndFaq(headings, frontmatter, file.resolved, siteContract.faqHeading);
  // Lint: mechanical defects a tool can check; fix before audit.
  const warnings = [];
  // Shape signals: house-form and voice patterns; evidence for the auditor to judge, never a fix list.
  const signals = [];

  if (headingCounts.h1 > 1) warnings.push("More than one Markdown H1");
  if (headingJumps.length > 0) warnings.push("Heading level jump detected");
  if (headingCounts.h2 >= 8 && headingCounts.h3 === 0) {
    signals.push("Flat hierarchy: at least 8 H2 headings and no H3 headings");
  }
  if (duplicateHeadings.length > 0) warnings.push("Duplicate heading text detected");
  if (images.some((image) => image.alt.length === 0)) warnings.push("Image with empty alt text detected");
  if (repeatedLinkTargets.length > 0) {
    warnings.push(
      `Same destination linked 3 or more times (${repeatedLinkTargets.map(({ target, count }) => `${target} ×${count}`).join("; ")})`,
    );
  }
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
  if (listPunctuation.typographicListMarkers > 0) {
    warnings.push("Typographic dash or bullet used as a list marker");
  }
  if (listPunctuation.mixedUnorderedMarkers) {
    warnings.push("Mixed unordered list markers detected");
  }
  if (listPunctuation.listItemsWithEmDashCount > 0) {
    warnings.push(
      `Em dash inside list item(s) detected (${listPunctuation.listItemsWithEmDashCount})`,
    );
  }
  if (listPunctuation.boldLabelEmDashCount > 0) {
    warnings.push("Bold list label uses an em dash instead of a colon");
  }
  if (listPunctuation.lowercaseListItemCount > 0) {
    warnings.push(
      `List item(s) start with a lowercase letter (${listPunctuation.lowercaseListItemCount})`,
    );
  }
  if (listPunctuation.bulletCharCount > 0) {
    warnings.push(
      `Bullet character (•) detected ${listPunctuation.bulletCharCount} time(s)`,
    );
  }
  if (sentencePunctuation.stackedQuestionCount > 0) {
    warnings.push("Stacked question marks detected");
  }
  if (sentencePunctuation.stackedExclamationCount > 0) {
    warnings.push("Stacked exclamation marks detected");
  }
  if (sentencePunctuation.questionExclamationCount > 0) {
    warnings.push("Mixed ?! punctuation detected");
  }
  if (sentencePunctuation.longEllipsisCount > 0) {
    warnings.push("Ellipsis with other than three dots detected");
  }
  if (sentencePunctuation.exclamationCount >= 3) {
    warnings.push(
      `Repeated exclamation marks detected (${sentencePunctuation.exclamationCount})`,
    );
  }
  if (sentencePunctuation.ellipsisCount >= 5) {
    warnings.push(
      `Repeated ellipsis detected (${sentencePunctuation.ellipsisCount})`,
    );
  }
  if (sentencePunctuation.spacedSlashCount > 0) {
    warnings.push(
      `Spaced slash detected (${sentencePunctuation.spacedSlashCount}); licensed only for joined verse lines`,
    );
  }
  if (sentencePunctuation.slashStackCount > 0) {
    warnings.push(
      `Long slash-stack of topics detected (${sentencePunctuation.slashStackCount})`,
    );
  }
  if (sentencePunctuation.conjunctionStackCount > 0) {
    warnings.push(
      `Stacked pause mark with thì/và detected (${sentencePunctuation.conjunctionStackCount}: , thì=${sentencePunctuation.commaThiCount}, , và=${sentencePunctuation.commaVaCount}, . Và=${sentencePunctuation.periodVaCount})`,
    );
  }
  if (terminology.falseFriendGlossCount > 0) {
    warnings.push(
      `False-friend English gloss detected (${terminology.falseFriendGlossCount}); see the terminology lexicon (blog-write terminology.mjs search)`,
    );
  }
  if (terminology.repeatedGlossPairCount > 0) {
    warnings.push(
      `Repeated bilingual gloss after first use detected (${terminology.repeatedGlossPairCount} pair(s))`,
    );
  }
  if (!openingSummary.present) {
    signals.push(
      openingSummary.misplaced
        ? `${leadLabel} callout is present but is not the first body element`
        : `Opening has no ${leadLabel} callout (the default form; fine when the opening still answers the intent)`,
    );
  }
  if (
    openingSummary.present &&
    (openingSummary.sapoParagraphCount < 2 ||
      openingSummary.sapoParagraphCount > 3)
  ) {
    signals.push(
      `Sapo is ${openingSummary.sapoParagraphCount} paragraph(s) before the first H2 (default 2 or 3)`,
    );
  }
  if (openingSummary.sapoBrandCta) {
    warnings.push(
      "Sapo invite uses a brand that is not the recorded identity speaker",
    );
  }
  if (openingSummary.sapoOutlineDump) {
    signals.push("Sapo dumps the outline as trong bài này bạn sẽ");
  }
  if (openingSummary.sapoTocHandoff) {
    signals.push(
      "Sapo previews upcoming sections (Phần dưới / rồi lần lượt / từ việc X tới Y) instead of naming one topic focus",
    );
  }
  if (openingSummary.sapoRepeatedBai) {
    signals.push(
      "Sapo repeats bài này then bài viết dưới đây in the same paragraph",
    );
  }
  if (openingSummary.sapoAudienceAnnounce) {
    signals.push(
      "Sapo announces the audience or the skip instead of using easy language",
    );
  }
  if (openingSummary.sapoEpochCliche) {
    signals.push(
      "Sapo uses epoch/cliché stakes (Trong kỷ nguyên số / tốc độ và sự chính xác)",
    );
  }
  if (identityVoice.writer && voiceProxies.writerCount === 0) {
    signals.push(
      `No first-person ${identityVoice.writer} detected; identity file records ${identityVoice.writer}–${identityVoice.reader ?? "?"}`,
    );
  }
  if (voiceProxies.companyTheaterCount > 0) {
    signals.push(
      `In-house company theater phrasing detected (${voiceProxies.companyTheaterCount})`,
    );
  }
  if (voiceProxies.brandCtaCount > 0) {
    warnings.push(
      `Invite uses a brand that is not the recorded identity speaker (${voiceProxies.brandCtaCount})`,
    );
  }
  if (voiceProxies.unglossedInitialismCount > 0) {
    warnings.push(
      `Keep-English initialism without first-use gloss (${voiceProxies.unglossedInitialisms.join(", ")}); material for a non-tech audience`,
    );
  }
  if (openingSummary.headingAsSummary.length > 0) {
    signals.push(
      `Lead summary written as a heading, so it enters the table of contents (${openingSummary.headingAsSummary.join("; ")})`,
    );
  }
  if (missingH2H3Bridges.length > 0) {
    signals.push(
      `H2 jumps to H3 with no bridge paragraph (${missingH2H3Bridges.join("; ")})`,
    );
  }
  if (imageRhythm.densityIssue) signals.push(imageRhythm.densityIssue);
  for (const issue of imageRhythm.placementIssues) signals.push(issue);
  if (closeAndFaq.lastH2IsFaq) {
    signals.push(
      `Last H2 is a FAQ; check the reader still gets the takeaway or decision: ${closeAndFaq.lastH2}`,
    );
  }
  if (closeAndFaq.terminologyExplainer && !closeAndFaq.hasFaqH2) {
    signals.push(
      "Title or slug looks like a là gì explainer and has no FAQ H2 (fine when the body answers the leftover questions)",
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
    repeatedLinkTargets,
    tableRows,
    listItems,
    dashPunctuation,
    quotePunctuation,
    listPunctuation,
    sentencePunctuation,
    terminology,
    openingSummary,
    voiceProxies,
    missingH2H3Bridges,
    imageRhythm,
    closeAndFaq,
    warnings,
    signals,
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
  const listFields = [
    "hyphenMarkerCount",
    "asteriskMarkerCount",
    "plusMarkerCount",
    "typographicListMarkers",
    "listItemsWithEmDashCount",
    "boldLabelEmDashCount",
    "lowercaseListItemCount",
  ];
  const sentenceFields = [
    "semicolonCount",
    "questionCount",
    "exclamationCount",
    "ellipsisCount",
    "spacedSlashCount",
    "slashStackCount",
    "commaThiCount",
    "commaVaCount",
    "periodVaCount",
    "conjunctionStackCount",
  ];
  const terminologyFields = ["falseFriendGlossCount", "repeatedGlossPairCount"];
  const voiceFields = [
    "minhCount",
    "banCount",
    "companyTheaterCount",
    "brandCtaCount",
    "unglossedInitialismCount",
  ];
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

  result.listPunctuation = {};
  for (const field of listFields) {
    const baseValue = base.listPunctuation[field];
    const candidateValue = candidate.listPunctuation[field];
    const difference = candidateValue - baseValue;
    result.listPunctuation[field] = {
      base: baseValue,
      candidate: candidateValue,
      difference,
      percent: baseValue === 0 ? null : Number(((difference / baseValue) * 100).toFixed(1)),
    };
  }

  result.sentencePunctuation = {};
  for (const field of sentenceFields) {
    const baseValue = base.sentencePunctuation[field];
    const candidateValue = candidate.sentencePunctuation[field];
    const difference = candidateValue - baseValue;
    result.sentencePunctuation[field] = {
      base: baseValue,
      candidate: candidateValue,
      difference,
      percent: baseValue === 0 ? null : Number(((difference / baseValue) * 100).toFixed(1)),
    };
  }

  result.terminology = {};
  for (const field of terminologyFields) {
    const baseValue = base.terminology[field];
    const candidateValue = candidate.terminology[field];
    const difference = candidateValue - baseValue;
    result.terminology[field] = {
      base: baseValue,
      candidate: candidateValue,
      difference,
      percent: baseValue === 0 ? null : Number(((difference / baseValue) * 100).toFixed(1)),
    };
  }

  result.voiceProxies = {};
  for (const field of voiceFields) {
    const baseValue = base.voiceProxies[field];
    const candidateValue = candidate.voiceProxies[field];
    const difference = candidateValue - baseValue;
    result.voiceProxies[field] = {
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
    `- Images: ${candidate.images} (missing alt: ${candidate.imagesMissingAlt}; density min ${candidate.imageRhythm.min}, target ${candidate.imageRhythm.target})`,
    `- Links: internal=${candidate.internalLinks}, external=${candidate.externalLinks}`,
    `- Table rows: ${candidate.tableRows}; list items: ${candidate.listItems}`,
    `- Dash punctuation: em=${candidate.dashPunctuation.emDashCount}, en=${candidate.dashPunctuation.enDashCount}, spaced hyphen-as-dash=${candidate.dashPunctuation.spacedHyphenAsDashCount}`,
    `- Quote punctuation: spans=${candidate.quotePunctuation.quotedSpanCount}, short labels=${candidate.quotePunctuation.shortQuotedTermCount}, unpaired=${candidate.quotePunctuation.unpaired}, mixed styles=${candidate.quotePunctuation.mixedStyles}`,
    `- List punctuation: hyphen=${candidate.listPunctuation.hyphenMarkerCount}, asterisk=${candidate.listPunctuation.asteriskMarkerCount}, plus=${candidate.listPunctuation.plusMarkerCount}, typographic markers=${candidate.listPunctuation.typographicListMarkers}, em dash in items=${candidate.listPunctuation.listItemsWithEmDashCount}, bold-label em dash=${candidate.listPunctuation.boldLabelEmDashCount}, lowercase start=${candidate.listPunctuation.lowercaseListItemCount}, bullet chars=${candidate.listPunctuation.bulletCharCount}`,
    `- Sentence punctuation: semicolon=${candidate.sentencePunctuation.semicolonCount}, question=${candidate.sentencePunctuation.questionCount}, exclamation=${candidate.sentencePunctuation.exclamationCount}, ellipsis=${candidate.sentencePunctuation.ellipsisCount}, spaced slash=${candidate.sentencePunctuation.spacedSlashCount}, slash-stack=${candidate.sentencePunctuation.slashStackCount}, , thì=${candidate.sentencePunctuation.commaThiCount}, , và=${candidate.sentencePunctuation.commaVaCount}, . Và=${candidate.sentencePunctuation.periodVaCount}`,
    `- Terminology: false-friend glosses=${candidate.terminology.falseFriendGlossCount}, repeated gloss pairs=${candidate.terminology.repeatedGlossPairCount}`,
    `- Voice proxies: writer=${candidate.voiceProxies.writer ?? "unrecorded"} (${candidate.voiceProxies.writerCount ?? candidate.voiceProxies.minhCount}), reader=${candidate.voiceProxies.reader ?? "unrecorded"} (${candidate.voiceProxies.readerCount ?? candidate.voiceProxies.banCount}), company theater=${candidate.voiceProxies.companyTheaterCount}, brand CTA=${candidate.voiceProxies.brandCtaCount}, unglossed initialisms=${candidate.voiceProxies.unglossedInitialismCount}${candidate.voiceProxies.unglossedInitialisms.length ? ` (${candidate.voiceProxies.unglossedInitialisms.join(", ")})` : ""}. Humor is not scored.`,
    `- Opening quick summary: ${candidate.openingSummary.present ? "present" : candidate.openingSummary.misplaced ? "misplaced" : "missing"}; sapo paragraphs=${candidate.openingSummary.sapoParagraphCount}${candidate.openingSummary.sapoBrandCta ? "; sapo brand invite not identity speaker" : ""}${candidate.openingSummary.sapoOutlineDump ? "; sapo outline dump" : ""}${candidate.openingSummary.sapoTocHandoff ? "; sapo TOC handoff" : ""}${candidate.openingSummary.sapoRepeatedBai ? "; sapo repeated bài" : ""}${candidate.openingSummary.sapoAudienceAnnounce ? "; sapo audience announce" : ""}${candidate.openingSummary.sapoEpochCliche ? "; sapo epoch cliché" : ""}${candidate.openingSummary.headingAsSummary.length ? `; heading-as-summary=${candidate.openingSummary.headingAsSummary.join(", ")}` : ""}`,
    `- H2-to-H3 bridges missing: ${candidate.missingH2H3Bridges.length ? candidate.missingH2H3Bridges.join("; ") : "none"}`,
    `- Image placement notes: ${candidate.imageRhythm.placementIssues.length ? candidate.imageRhythm.placementIssues.join("; ") : "none"}`,
    `- Last H2: ${candidate.closeAndFaq.lastH2 ?? "none"}${candidate.closeAndFaq.lastH2IsFaq ? "; last H2 is FAQ" : ""}`,
    `- FAQ H2: ${candidate.closeAndFaq.hasFaqH2 ? candidate.closeAndFaq.faqH2s.join("; ") : "none"}${candidate.closeAndFaq.terminologyExplainer && !candidate.closeAndFaq.hasFaqH2 ? "; là gì explainer with no FAQ" : ""}`,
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
    lines.push(
      `- List punctuation: hyphen ${formatChange(comparison.listPunctuation.hyphenMarkerCount)}; em dash in items ${formatChange(comparison.listPunctuation.listItemsWithEmDashCount)}; bold-label em dash ${formatChange(comparison.listPunctuation.boldLabelEmDashCount)}; lowercase start ${formatChange(comparison.listPunctuation.lowercaseListItemCount)}`,
    );
    lines.push(
      `- Sentence punctuation: semicolon ${formatChange(comparison.sentencePunctuation.semicolonCount)}; question ${formatChange(comparison.sentencePunctuation.questionCount)}; exclamation ${formatChange(comparison.sentencePunctuation.exclamationCount)}; ellipsis ${formatChange(comparison.sentencePunctuation.ellipsisCount)}; , thì ${formatChange(comparison.sentencePunctuation.commaThiCount)}; , và ${formatChange(comparison.sentencePunctuation.commaVaCount)}; . Và ${formatChange(comparison.sentencePunctuation.periodVaCount)}`,
    );
    lines.push(
      `- Terminology: false-friend glosses ${formatChange(comparison.terminology.falseFriendGlossCount)}; repeated gloss pairs ${formatChange(comparison.terminology.repeatedGlossPairCount)}`,
    );
    lines.push(
      `- Voice proxies: mình ${formatChange(comparison.voiceProxies.minhCount)}; bạn ${formatChange(comparison.voiceProxies.banCount)}; company theater ${formatChange(comparison.voiceProxies.companyTheaterCount)}; unglossed initialisms ${formatChange(comparison.voiceProxies.unglossedInitialismCount)}`,
    );
  }

  lines.push("", "## Lint (fix before audit)", "");
  if (candidate.warnings.length === 0) {
    lines.push("- None.");
  } else {
    for (const warning of candidate.warnings) lines.push(`- ${warning}`);
  }

  lines.push("", "## Shape signals (evidence for the auditor; not a fix list)", "");
  if (candidate.signals.length === 0) {
    lines.push("- None. Metrics still require editorial judgment.");
  } else {
    for (const signal of candidate.signals) lines.push(`- ${signal}`);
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

  if (candidate.listPunctuation.boldLabelEmDashExcerpts.length > 0) {
    lines.push("", "## Bold list labels with em dash", "");
    for (const excerpt of candidate.listPunctuation.boldLabelEmDashExcerpts) {
      lines.push(`- ${excerpt}`);
    }
  }

  if (candidate.listPunctuation.lowercaseListItemExcerpts.length > 0) {
    lines.push("", "## List items starting lowercase", "");
    for (const excerpt of candidate.listPunctuation.lowercaseListItemExcerpts) {
      lines.push(`- ${excerpt}`);
    }
  }

  if (candidate.sentencePunctuation.exclamationCount > 0) {
    lines.push("", "## Exclamation excerpts", "");
    for (const excerpt of candidate.sentencePunctuation.exclamationExcerpts) {
      lines.push(`- ${excerpt}`);
    }
  }

  if (candidate.sentencePunctuation.ellipsisCount > 0) {
    lines.push("", "## Ellipsis excerpts", "");
    for (const excerpt of candidate.sentencePunctuation.ellipsisExcerpts) {
      lines.push(`- ${excerpt}`);
    }
  }

  if (candidate.sentencePunctuation.conjunctionStackCount > 0) {
    lines.push("", "## Stacked pause mark + thì/và", "");
    for (const excerpt of candidate.sentencePunctuation.conjunctionStackExcerpts) {
      lines.push(`- ${excerpt}`);
    }
  }

  if (candidate.terminology.falseFriendGlossExcerpts.length > 0) {
    lines.push("", "## False-friend glosses", "");
    for (const excerpt of candidate.terminology.falseFriendGlossExcerpts) {
      lines.push(`- ${excerpt}`);
    }
  }

  if (candidate.terminology.repeatedGlossExcerpts.length > 0) {
    lines.push("", "## Repeated bilingual glosses", "");
    for (const excerpt of candidate.terminology.repeatedGlossExcerpts) {
      lines.push(`- ${excerpt}`);
    }
  }

  if (candidate.voiceProxies.companyTheaterExcerpts.length > 0) {
    lines.push("", "## Company-theater excerpts", "");
    for (const excerpt of candidate.voiceProxies.companyTheaterExcerpts) {
      lines.push(`- ${excerpt}`);
    }
  }

  return `${lines.join("\n")}\n`;
}

const args = parseArgs(process.argv.slice(2));
const candidate = analyze(readFile(args.candidate));
const base = args.base ? analyze(readFile(args.base)) : null;
const report = { candidate, base, comparison: delta(candidate, base) };

process.stdout.write(args.json ? `${JSON.stringify(report, null, 2)}\n` : renderMarkdown(report));
