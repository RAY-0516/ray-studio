// 给线上 520 专区截图，确认没被改坏
import { shoot, SIZES } from './_shot.mjs';

const url = process.env.URL || 'https://martina0214.top/520/';
await shoot({ url, tag: '520', sizes: SIZES, wait: 9000 });