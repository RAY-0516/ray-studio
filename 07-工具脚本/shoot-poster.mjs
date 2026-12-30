// 把 03-520海报/index.html 渲染成 1920x1080 PNG
import { chromium } from 'playwright-core';
import path from 'node:path';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const EXE = process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const SRC = path.join(import.meta.dirname, '..', '03-520海报', 'index.html');
const OUT = path.join(import.meta.dirname, 'shots');
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: EXE, args: ['--force-device-scale-factor=1'] });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(SRC).href, { waitUntil: 'load' });
await page.waitForTimeout(1500);
const file = path.join(OUT, 'poster-1920x1080.png');
await page.screenshot({ path: file });
await browser.close();
console.log('海报已导出', file);
console.log('缩成 1600x900 需要 ffmpeg，或者直接用画图/PS 等比缩放');