# 工作区约定（martina0214.top）

## 协作方式
- 全程用简体中文。
- **大方向先沟通，动手后不磨叽**：
  - 动手前先把方案/效果摆出来让用户选定（例如改门户背景，先给几个方案看到满意为止）。
  - 用户说“动手 / 套进去”之后就**一口气做完**，不要再为每一步细节反复确认（子项目里“修改前无需确认”说的就是这个，不冲突）。
  - 只有遇到**新的方向性岔路**（换方案、动内容、动素材、要发布）才停下来问。
- 改动攒一批，**只有用户说“发布”才部署**；不要改一点就上传。
- GPU 在跑模型训练，**不要占用 GPU**（不做本地渲染、转码、跑模型等重 GPU 的活）。

## 目录
| 路径 | 内容 |
|---|---|
| `site/` | 门户（Vite + React），根域名 `martina0214.top` |
| `520-studio/` | 520 专区源码，构建到 `site/public/520/` |
| `newyear-studio/`、`holiday-studio/` | 将来的专区，命名规则 `<名字>-studio` |
| `520-poster/` | 520 节日封面（16:9 海报，`index.html`）；卡片封面由它导出：先用 `_bg-lab/shoot-poster.mjs` 渲染成 PNG，再用 ffmpeg 缩到 1600×900 存成 `site/public/assets/covers/` 下的新文件名 |
| `_bg-lab/`、`_portal-preview/`、`_bg-shots/` | 背景实验室、门户预览副本、截图（临时实验用） |

## 插件使用（务必用上）
每次执行任务或更新网站内容前，先用上能用的插件，不要跳过：

- **做/改界面**：先 `skill("ui-design")`，再按需 `design_recommend` 取设计系统建议。
- **查设计规范**：`design_search`（88 风格 / 192 配色 / 字体 / UX 规范）。
- **审界面**：`design_review`（按严重度给规范清单）。
- **写完要看**：`preview_page` 打开 → `look_design` 看效果 → `check_design` 量问题；照设计稿做时用 `compare_design`。
- **文案/排版/布局/交互细节**：分别加载 `better-writing`、`better-typography`、`better-layout`、`better-ui`。
- **不能主动调**：`better-accessibility`、`better-colors`、`better-interface`、`interface-review` 只能等用户点名再用。

## 部署
- GitHub Pages + Actions，仓库里放构建产物；域名 `martina0214.top`（Cloudflare）。
- 详情见各子项目说明。
