import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const EXE = process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const OUT = path.join(import.meta.dirname, 'shots');
fs.mkdirSync(OUT, { recursive: true });

export async function shoot({ url, tag, sizes, wait = 7000 }) {
  const browser = await chromium.launch({ executablePath: EXE, args: GL });
  for (const s of sizes) {
    const ctx = await browser.newContext({ viewport: { width: s.w, height: s.h }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => console.log('页面报错', s.n, e.message.slice(0, 160)));
    await page.goto(url, { waitUntil: 'load', timeout: 45000 });
    await page.waitForTimeout(wait);
    const file = path.join(OUT, tag + '-' + s.n + '.png');
    await page.screenshot({ path: file });
    console.log('已截图', file);
    await ctx.close();
  }
  await browser.close();
}

export const SIZES = [
  { n: 'desktop', w: 1440, h: 900 },
  { n: 'mobile', w: 390, h: 844 }
];