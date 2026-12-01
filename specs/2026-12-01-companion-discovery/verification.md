# 小织首屏带读验收

2026-12-01 首屏带读初验在[本地预览](http://127.0.0.1:4186/)完成，截图与结果文件位于本地 `tmp/companion-discovery/`。后续标签图标和线上发布分别记录。

## 首次进入

运行 `node tmp/companion-discovery/preview.cjs` 采集正常首屏，页面滚动位置为 0，对话框默认关闭。坐标与图块尺寸以浏览器 CSS 像素计。

| 视口 | 人物图块 | 两个带读入口的纵向范围 | 截图 |
| --- | --- | --- | --- |
| 1440 × 900 | 173 × 173 | 323–374px | `home-1440.png` |
| 390 × 844 | 117 × 117 | 316–409px | `home-390.png` |
| 320 × 568 | 112 × 112 | 364–457px | `home-320.png` |

PET06、PET09 还覆盖 485、820、1024、1280px 宽度。上述七组视口的首屏均完整呈现 H1、角色、两张书签与原有论文和源码入口。320px 下将字号放大到 200% 后，页面可纵向阅读，横向宽度为 320px。滚过主视觉后可用顶栏入口继续互动。`guide.png`

## 两条阅读路线

- PET07　4 分钟速读直接打开 `blog/claude-code-visuals.html`，文章标注和 `blog/posts.json` 均为 4 分钟。文章末尾的带读书签延伸到 `blog/kv-cache-reuse.html#two-caches` 的两种缓存对照。在文章内唤小织也可以打开同一段。逐字比对 `<main>` 与 Git HEAD，原文章正文相同。`quick-bookmark.png`
- PET07　训练实战直接到 `projects/reposocratic.html#training-heading`。小织的提示指向同页 `#evaluation` 的三组策略对照。两条路线均实测完整到达下一站，桌面键盘、手机触屏和 320px 禁用脚本均可使用。`training-bookmark.png`
- PET07、PET09　抽取笔记时显示真实条目的时长与摘要。缺少可选字段时可按标题访问。HTTP 503、空索引、损坏 JSON、挂起超时、恢复重试与慢响应被新问候取代均通过。

## 角色与构建

- PET08　[白色版图集](../../assets/plates/xiaozhi-white.png)为 432 × 144 PNG，16 种实色、透明轮廓，10,472 字节。三个姿态分别包含 253、261、293 个纯白像素。发布目录副本与源文件相同，旧版留作本地造型对照。提示词保存在本地 `artwork.md`。
- PET09　运行 `node tmp/companion-discovery/verify.cjs`，65 组检查全部通过，包含 14 个正式路由在桌面和 320px 的回归，以及触屏提起、焦点返回、减少动态、打印和新路线验收。`checks.json`
- PET09　`node tools/stamp-assets.mjs` 同步资源指纹。`node --check js/main.js`、`node tools/validate-site.mjs`、`node tools/build-site.mjs`、`node tools/validate-site.mjs --dist`、`git diff --check` 通过。源站校验 15 个 HTML、305 个本地链接；发布产物共 61 个文件，校验 14 个 HTML、289 个本地链接。本地 HTTP 预览对首页与新角色 PNG 返回 200，对规格目录与旧版 PNG 返回 404。

## 标签页图标

- PET10　按 16 × 16 网格绘制[小织头像](../../favicon.svg)，同时导出含 16、32、48 像素三种尺寸的 [ICO](../../favicon.ico)。在深浅背景下检查实际显示尺寸，逐像素比对三个尺寸的 SVG 渲染与 ICO 解码结果，颜色和透明边缘均一致。
- PET10　14 个正式路由与文章模板使用同一对带内容指纹的图标。对源码及构建目录共 29 个 HTML 逐一解析，嵌套页的地址均能解析到站点根目录。清洁 Chrome 测试配置的标签图标数据库保存了新 ICO 地址，所存 16px 与 32px 位图均和导出像素逐字节一致。本地证据在 `tmp/favicon-release/`。
- PET10　图标指纹为 SVG `2e5423d876` 和 ICO `a79848d9cb`。再次运行 `node tools/stamp-assets.mjs` 更新 0 页。本次源站校验 15 个 HTML、320 个本地链接，白名单构建输出 62 个文件，构建校验 14 个 HTML、303 个本地链接。

## 正式发布

2026-12-01，[实现提交 ea81e87](https://github.com/fjnuslw/fjnuslw.github.io/commit/ea81e87dd20f7aafe974d7d50a272b5af0be70af) 由 `fjnuslw` 正常推送至 `main`。GitHub Actions 记录的执行人同为 `fjnuslw`，`build` 与 `deploy` 均为 `success`。[部署记录](https://github.com/fjnuslw/fjnuslw.github.io/actions/runs/46597257560)

正式域名上的 20 项 GET 均返回 HTTP 200。14 个页面与本地构建内容一致，另核对了带版本号的 SVG 和 ICO、根目录 ICO、角色图集及页面实际引用的共享 CSS 和 JS。文本比对统一换行，二进制文件按 SHA-256 比对。[正式首页](https://fjnuslw.github.io/) · [标签头像](https://fjnuslw.github.io/favicon.svg?v=2e5423d876)
