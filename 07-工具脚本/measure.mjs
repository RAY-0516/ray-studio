// 量页面帧率，看 WebGL 背景会不会拖慢
// 用法：URLS=http://localhost:5173/ node measure.mjs
import { chromium } from 'playwright-core';

const EXE = process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const urls = (process.env.URLS || 'http://localhost:5173/').split(',');
const browser = await chromium.launch({ executablePath: EXE, args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
for (const u of urls) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(u, { waitUntil: 'load', timeout: 30000 });
  await page.waitForTimeout(4000);
  const fps = await page.evaluate(() => new Promise((res) => {
    let n = 0; const t0 = performance.now();
    const tick = () => { n++; if (performance.now() - t0 < 3000) requestAnimationFrame(tick); else res(n / ((performance.now() - t0) / 1000)); };
    requestAnimationFrame(tick);
  }));
  console.log(u, 'fps=' + fps.toFixed(1));
  await ctx.close();
}
await browser.close();