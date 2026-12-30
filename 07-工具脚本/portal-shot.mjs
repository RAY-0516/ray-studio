// 给门户 / 任意页面截图（桌面 + 手机两档）
// 用法：node portal-shot.mjs   或   URL=http://localhost:5173/ node portal-shot.mjs
import { shoot, SIZES } from './_shot.mjs';

const url = process.env.URL || 'http://localhost:5173/';
const tag = process.env.TAG || 'portal';
const wait = Number(process.env.WAIT || 7000);

await shoot({ url, tag, sizes: SIZES, wait });