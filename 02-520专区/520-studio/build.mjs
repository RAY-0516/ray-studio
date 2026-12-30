import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(root, '_site');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const pieces = { style: '', importmap: '', classic: '', module: '', title: '' };

const styleMatch = html.match(/<style[^>]*>([\s\S]*?)<\/style>/);
if (styleMatch) pieces.style = styleMatch[1];

const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/);
if (titleMatch) pieces.title = titleMatch[1];

const withoutScripts = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/g, (full, attrs, code) => {
  if (/\bsrc\s*=/.test(attrs)) return full;
  if (/type\s*=\s*["']importmap["']/.test(attrs)) { pieces.importmap = code; return ''; }
  if (/type\s*=\s*["']module["']/.test(attrs)) { pieces.module = code; return ''; }
  pieces.classic = code;
  return '';
});

const withoutStyle = withoutScripts.replace(/<style[^>]*>[\s\S]*?<\/style>/, '');
const bodyMatch = withoutStyle.match(/<body([^>]*)>([\s\S]*?)<\/body>/);
if (!bodyMatch) throw new Error('no body');
const bodyAttrs = bodyMatch[1];
const bodyHtml = bodyMatch[2].trim();

let shell = withoutStyle.replace(/<title>[\s\S]*?<\/title>/, '<title></title>');
shell = shell.replace(/<body([^>]*)>[\s\S]*?<\/body>/, '<body' + bodyAttrs + '>\n<script src="main.js"></script>\n</body>');
shell = shell.replace(/(href|src)="([^"]*)"/g, (m, k, v) => k + '="' + encodeURI(v) + '"');

const b64 = (s) => Buffer.from(s, 'utf8').toString('base64');

const loader = [
  '(function () {',
  '  function dec(s) {',
  '    var b = atob(s), n = b.length, a = new Uint8Array(n);',
  '    for (var i = 0; i < n; i++) a[i] = b.charCodeAt(i);',
  '    return new TextDecoder().decode(a);',
  '  }',
  '  document.title = dec("' + b64(pieces.title) + '");',
  '  var st = document.createElement("style");',
  '  st.textContent = dec("' + b64(pieces.style) + '");',
  '  document.head.appendChild(st);',
  '  document.body.innerHTML = dec("' + b64(bodyHtml) + '");',
  '  var cs = document.createElement("script");',
  '  cs.textContent = dec("' + b64(pieces.classic) + '");',
  '  document.body.appendChild(cs);',
  '  var im = document.createElement("script");',
  '  im.type = "importmap";',
  '  im.textContent = dec("' + b64(pieces.importmap) + '");',
  '  document.head.appendChild(im);',
  '  var md = document.createElement("script");',
  '  md.type = "module";',
  '  md.textContent = dec("' + b64(pieces.module) + '");',
  '  document.body.appendChild(md);',
  '})();',
  ''
].join('\n');

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'index.html'), shell, 'utf8');
fs.writeFileSync(path.join(outDir, 'main.js'), loader, 'utf8');
fs.writeFileSync(path.join(outDir, 'CNAME'), 'martina0214.top\n', 'utf8');

const assets = ['图标.ico', 'music.mp3', 'music2.mp3'];
for (const f of fs.readdirSync(root)) {
  if (/^图片.*\.(jpg|jpeg|png|webp)$/i.test(f)) assets.push(f);
}
for (const f of assets) {
  const from = path.join(root, f);
  if (fs.existsSync(from)) fs.copyFileSync(from, path.join(outDir, f));
  else console.warn('missing asset: ' + f);
}

const kb = (n) => (n / 1024).toFixed(1) + ' KB';
console.log('build ok -> _site');
console.log('index.html ' + kb(fs.statSync(path.join(outDir, 'index.html')).size) + ' | main.js ' + kb(fs.statSync(path.join(outDir, 'main.js')).size));
