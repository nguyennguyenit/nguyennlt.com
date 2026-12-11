---
name: thumbnail-generator
description: "Render a blog article's cover image (thumbnail, featured/OG image) from the site's one fixed brand template: set up once, then each article needs only a title and a real photo; outputs PNG/WebP through headless Chrome/Edge, or an offline HTML file with a download button when no browser is available. Use for thumbnail, cover image, featured image, ảnh bìa, ảnh đại diện bài. Not for images inside the article body (blog-visuals)."
---

# Thumbnail generator

Goal: every article cover on the site looks like one brand, and an article needs nothing beyond its title and a real photo. The cover is not an in-body visual: it never goes in the `blog-visuals` manifest, and its `ogImage` path follows the site contract (`.editorial/site.md`).

Run commands from the site repository root (where `.editorial/` lives). `<TG>` means this skill's folder; replace it with the real path when running a command. Requires Node >= 22 and Chrome, Edge, or Chromium; no network, no packages.

## Setup (once per site, stop)

1. Ask the owner for ratio (16:9, 1.91:1, 4:3…), width, brand colors, and logo. Height is `round(width / ratio)`.
2. Optional custom background: generate it with the host image tool. The prompt states the exact ratio and size, **no text and no logo**, the left half free for the title and the right half for the photo, brand colors, flat modern layout. `init` rejects a background with the wrong ratio.
3. Build the template:
   ```bash
   node <TG>/scripts/thumbnail.mjs init --ratio 16:9 --width 1200 --primary "#0B3D6E" --accent "#FFC531" --text "#FFFFFF" [--logo logo.png] [--background bg.png]
   ```
   Without `--background` it generates `background.svg` (gradient, wave edge, dots, plus marks). Everything lands in `.editorial/thumbnail/` (`template.json`, background, logo) with `sample.png`.
4. Show `sample.png` to the owner **as an image in chat** (a path is not review) and stop for approval. To change the design, re-run `init`; never edit `template.json` by hand.

## Per article

```bash
node <TG>/scripts/thumbnail.mjs render --title "Title: highlighted part" --photo photo.jpg [--slug <slug>] [--out <path>] [--format png|webp] [--html] [--json]
```

- Input is only the title and a real article photo (PNG/JPEG/WebP); never stock images of unknown origin. Layout, font (Be Vietnam Pro, embedded), colors, and logo come from the template.
- The part of the title after the first `:` takes the accent color; long titles wrap and shrink.
- Without `--out`, the file goes to `assetRoot` from `.editorial/site.json` (with `{slug}` filled in) as `cover.<format>`.
- Show the rendered cover to the owner as an image in chat.

No browser found → `render` writes `<out>.html` (for example `cover.png.html`); open it and click **Tải ảnh** to save the image (same renderer, offline). Force this path with `--html`; pick a browser with `SEOKIT_BROWSER=/absolute/path/to/chrome`. Tested on macOS Chrome; Windows/Edge untested.

## Editing this skill

Keep this file short and directional. The cover's role and checks are a rule in the blog-write dataset (`node <BW>/scripts/editorial.mjs show visuals-thumbnail-cover-role`, `<BW>` = sibling `blog-write` folder); design changes go through `init`. Be Vietnam Pro is under the OFL (`assets/fonts/OFL.txt`).
