// Single canvas renderer. Inlined by scripts/lib/page.mjs after `const DATA = ...;`, so it runs identically
// in headless Chrome (image read from <pre id="out">) and in the offline fallback page (download button).
// Only fillText/drawImage are used; no network, no DOM text layout.
(async function render() {
  const FAMILY = DATA.fontFamily;
  const out = document.createElement("pre");
  out.id = "out";
  const fail = (message) => {
    out.setAttribute("data-error", "1");
    out.textContent = String(message);
    document.body.appendChild(out);
  };
  try {
    const faces = DATA.fonts.map((f) => new FontFace(FAMILY, `url(${f.url})`, { weight: String(f.weight) }));
    await Promise.all(faces.map((face) => face.load()));
    faces.forEach((face) => document.fonts.add(face));
    await Promise.all([400, 700, 800].map((w) => document.fonts.load(`${w} 40px "${FAMILY}"`)));
    const fontsCheck = document.fonts.check(`700 40px "${FAMILY}"`);

    const loadImage = async (url) => {
      const img = new Image();
      img.src = url;
      await img.decode();
      return img;
    };
    const [bg, photo, logo] = await Promise.all([
      loadImage(DATA.images.background),
      loadImage(DATA.images.photo),
      DATA.images.logo ? loadImage(DATA.images.logo) : null,
    ]);

    const canvas = document.createElement("canvas");
    canvas.width = DATA.width;
    canvas.height = DATA.height;
    const ctx = canvas.getContext("2d");
    const tpl = DATA.template;

    ctx.drawImage(bg, 0, 0, DATA.width, DATA.height);

    // Photo: cover-fit inside the template's masked region.
    const p = tpl.photo;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.clip(new Path2D(p.maskPath));
    const pScale = Math.max(p.w / photo.naturalWidth, p.h / photo.naturalHeight);
    const pw = photo.naturalWidth * pScale;
    const ph = photo.naturalHeight * pScale;
    ctx.drawImage(photo, (p.w - pw) / 2, (p.h - ph) / 2, pw, ph);
    ctx.restore();

    // Logo: contain-fit, right-aligned in its box.
    if (logo) {
      const l = tpl.logo;
      const lScale = Math.min(l.w / logo.naturalWidth, l.h / logo.naturalHeight);
      const lw = logo.naturalWidth * lScale;
      const lh = logo.naturalHeight * lScale;
      ctx.drawImage(logo, l.x + l.w - lw, l.y + (l.h - lh) / 2, lw, lh);
    }

    // Title: the part after the first ":" is accent coloured.
    const t = tpl.title;
    const title = DATA.title.replace(/\s+/g, " ").trim();
    const colon = title.indexOf(":");
    const tokens = [];
    const addWords = (text, color) => {
      for (const word of text.split(" ")) if (word) tokens.push({ word, color });
    };
    if (colon === -1) addWords(title, t.color);
    else {
      addWords(title.slice(0, colon + 1), t.color);
      addWords(title.slice(colon + 1), t.accentColor);
    }

    const lineHeight = 1.22;
    const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    const graphemes = (text) => Array.from(segmenter.segment(text), (part) => part.segment);
    const widthOf = (text) => ctx.measureText(text).width;

    // Split a word wider than the title box into pieces that each fit, never inside a grapheme cluster.
    const splitWord = (word) => {
      const pieces = [];
      let current = "";
      for (const g of graphemes(word)) {
        if (current && widthOf(current + g) > t.w) {
          pieces.push(current);
          current = "";
        }
        current += g;
      }
      if (current) pieces.push(current);
      return pieces;
    };

    const layout = (size) => {
      ctx.font = `${t.font.weight} ${size}px "${FAMILY}"`;
      const space = widthOf(" ");
      const lines = [];
      let line = null;
      const place = (token, width, fresh) => {
        if (!fresh && line && line.width + space + width <= t.w) {
          line.items.push({ ...token, x: line.width + space });
          line.width += space + width;
        } else {
          line = { items: [{ ...token, x: 0 }], width };
          lines.push(line);
        }
      };
      for (const token of tokens) {
        const width = widthOf(token.word);
        if (width <= t.w) place(token, width, false);
        else {
          splitWord(token.word).forEach((piece, i) => place({ ...token, word: piece }, widthOf(piece), i === 0));
        }
      }
      const fits = lines.length <= t.maxLines && lines.length * size * lineHeight <= t.h;
      return { lines, fits };
    };

    let size = t.maxSize;
    let result = layout(size);
    while (!result.fits && size > t.minSize) {
      size = Math.max(t.minSize, size - 2);
      result = layout(size);
    }
    let lines = result.lines;
    if (!result.fits) {
      // Still too long at minSize: keep the rows that fit and end the last one with an ellipsis within the box.
      const rows = Math.max(1, Math.min(t.maxLines, Math.floor(t.h / (size * lineHeight))));
      lines = lines.slice(0, rows);
      const last = lines[lines.length - 1];
      const space = widthOf(" ");
      const ellipsis = widthOf("…");
      while (last.items.length > 1 && last.width + ellipsis > t.w) {
        const dropped = last.items.pop();
        last.width = dropped.x - space;
      }
      const tail = last.items[last.items.length - 1];
      const chars = graphemes(tail.word.replace(/[,.:;!?]+$/, ""));
      while (chars.length && tail.x + widthOf(chars.join("") + "…") > t.w) chars.pop();
      tail.word = chars.join("") + "…";
      last.width = tail.x + widthOf(tail.word);
    }
    const maxLineWidth = Math.max(...lines.map((ln) => ln.width));

    ctx.font = `${t.font.weight} ${size}px "${FAMILY}"`;
    ctx.textBaseline = "middle";
    const blockHeight = lines.length * size * lineHeight;
    const top = t.y + (t.h - blockHeight) / 2;
    lines.forEach((ln, i) => {
      const y = top + (i + 0.5) * size * lineHeight;
      for (const item of ln.items) {
        ctx.fillStyle = item.color;
        ctx.fillText(item.word, t.x + item.x, y);
      }
    });

    const mime = DATA.format === "webp" ? "image/webp" : "image/png";
    const dataUrl = canvas.toDataURL(mime, 0.95);

    const meta = document.createElement("pre");
    meta.id = "meta";
    meta.textContent = JSON.stringify({ fontsCheck, fontSize: size, lines: lines.length, maxLineWidth });
    document.body.appendChild(meta);

    out.textContent = dataUrl;
    out.setAttribute("data-done", "1");
    document.body.appendChild(out);

    if (DATA.interactive) {
      out.style.display = "none";
      document.body.style.cssText = "margin:0;padding:16px;background:#f3f4f6;font-family:sans-serif";
      canvas.style.cssText = "max-width:100%;height:auto;display:block;box-shadow:0 2px 12px rgba(0,0,0,.25)";
      const button = document.createElement("button");
      button.textContent = "Tải ảnh";
      button.style.cssText = "margin:16px 0;padding:10px 24px;font-size:16px;cursor:pointer";
      button.addEventListener("click", () => {
        canvas.toBlob((blob) => {
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = DATA.filename;
          document.body.appendChild(a);
          a.click();
          a.remove();
        }, mime, 0.95);
      });
      document.body.appendChild(button);
      document.body.appendChild(canvas);
    }
  } catch (error) {
    fail(error && error.message ? error.message : error);
  }
})();
