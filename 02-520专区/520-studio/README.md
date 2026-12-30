# Ray的小屋

520 限定版静态页面。源码是可读的单文件 `index.html`，部署时由 `build.mjs` 打包成不可直接阅读的产物。

## 目录

| 路径 | 说明 |
|---|---|
| `index.html` | 唯一源码，样式、结构、逻辑、3D 场景都在里面 |
| `build.mjs` | 零依赖构建脚本，产出 `_site/` |
| `_site/` | 构建产物，已加入 .gitignore，不要手动改 |
| `网站上传/` | 历史部署包，仅作归档，构建不再读取 |
| `docs/` | 早期设计与改造文档 |
| `.github/workflows/deploy.yml` | 推送后自动构建并发布到 GitHub Pages |

## 本地开发

```bash
node build.mjs
npx serve _site
```

改的都是根目录的 `index.html`，改完跑一次 `node build.mjs` 就能看到打包后的效果。

## 打包做了什么

`build.mjs` 把 `index.html` 拆成四块：内联样式、body 结构、普通脚本、3D 模块，分别 base64 后塞进 `_site/main.js`。
页面打开时浏览器解码并还原，右键查看源代码只会看到一个空的骨架和一段 base64，看不到任何中文。

- 标题在运行时还原，所以 `_site/index.html` 里 `<title>` 是空的
- 图标文件名做了 URL 编码
- base64 只是编码，不是加密，只能挡住随手右键

## 部署

推送到 `master` 分支即可，Actions 会执行 `node build.mjs` 并发布 `_site`。
自定义域名写在 `_site/CNAME`，由构建脚本生成。

## 注意

- 不要直接改 `_site/`，下次构建会被覆盖
- 视频文件已移除，04/05 号卡片改用 `图片16.jpg` 占位；构建脚本会自动收集根目录下所有 `图片*.jpg`
