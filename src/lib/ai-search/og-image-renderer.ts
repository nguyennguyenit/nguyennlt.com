import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { ogTemplate, type OgTemplateInput } from './og-image-template';

const FONT_REG = path.resolve(process.cwd(), 'src/assets/fonts/BeVietnamPro-Regular.ttf');
const FONT_BOLD = path.resolve(process.cwd(), 'src/assets/fonts/BeVietnamPro-Bold.ttf');

let cachedFonts: Array<{ name: string; data: Buffer; weight: 400 | 700; style: 'normal' }> | null =
  null;

function loadFonts() {
  if (cachedFonts) return cachedFonts;
  cachedFonts = [
    {
      name: 'Be Vietnam Pro',
      data: readFileSync(FONT_REG),
      weight: 400,
      style: 'normal',
    },
    {
      name: 'Be Vietnam Pro',
      data: readFileSync(FONT_BOLD),
      weight: 700,
      style: 'normal',
    },
  ];
  return cachedFonts;
}

export async function renderOgPng(input: OgTemplateInput): Promise<Buffer> {
  const node = ogTemplate(input);

  // satori accepts a wider node shape than its public types reveal
  const svg = await satori(node as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: loadFonts(),
  });

  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } })
    .render()
    .asPng();

  return Buffer.from(png);
}
