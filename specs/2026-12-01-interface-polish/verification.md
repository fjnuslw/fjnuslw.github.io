# 界面与字体打磨验收

## 本地预览

2026-12-01，使用白名单构建和 Windows Chrome 浏览 `http://127.0.0.1:4186/`。先检查代表性首页，再同步共享导航、笔记目录和字号。记录保存在本地 `tmp/interface-polish/`。

| 需求 | 浏览器或构建证据 |
| --- | --- |
| UI01 | 320px 和 390px 的姓名与研究方向上下排列，两个方向词组同处一行。320×568 可见身份行、小织、读论文和读项目档案。首页及分享描述使用 Kaggler。 |
| UI02 | 桌面研究窗内两条链接共用外框。浏览器检查整行点击目标、悬停色与键盘可见焦点；LINKS.LOG 标题仅含文字。 |
| UI03 | 检查站点地图的 14 个入口。13 页共享导航与页脚的四个目的地顺序相同。文章和项目详情标记所属栏目；独立模拟页提供返回项目的链接。用键盘和触摸分别激活首页三个锚点，落点在导航下方。 |
| UI04 | 全部 6 篇、推理与缓存 3 篇、桌面 Agent 2 篇、工程复盘 3 篇。逐组核对文章、按下状态和计数，核对 JSON 与静态卡片，6 篇历史文章正文与起始提交逐篇一致。 |
| UI06 | Chrome 的实际字体记录显示，1440px 下姓名使用 Fusion Pixel（67px），研究方向使用微软雅黑（34px），研究卡和笔记卡标题为 23.1px，说明为 18.0px。手机姓名为 40px、方向为 20px。320px 笔记首篇标题从原先距顶 635px 提前到 306px，摘要在距顶 467px 以内完整显示。 |

本地脚本 `node tmp/interface-polish/verify.cjs` 通过 32 项检查，覆盖 320、390、485、820、1024、1280 和 1440px，另测 200% 文字及打印。触屏测试发现跨页淡入会截住无脚本访客紧接着点下的文章链接。页面转场现限于精细指针且允许动态效果的设备，复测可从本页锚点、顶栏一直点进第一篇文章。桌宠原有回归用例通过 `node tmp/interface-polish/companion-regression.cjs` 运行，包含索引异常、减少动态、无脚本和键盘焦点。

`node tools/stamp-assets.mjs` 重跑更新 0 页。源码校验通过 15 个 HTML、321 个本地链接；白名单构建输出 62 个文件，构建校验通过 14 个 HTML、304 个本地链接。命令为 `node tools/validate-site.mjs`、`node tools/build-site.mjs`、`node tools/validate-site.mjs --dist`、`node --check js/main.js`、`git diff --check`。

## 正式发布

2026-12-01，`fjnuslw` 将[实现提交 8540378](https://github.com/fjnuslw/fjnuslw.github.io/commit/8540378f9d65177bcf22b28eca985eeb809db1df)推送至 main。GitHub 确认执行人为 `fjnuslw`，`build` 与 `deploy` 作业均成功。[Pages 部署记录](https://github.com/fjnuslw/fjnuslw.github.io/actions/runs/46615180307)

正式域名的 23 次 GET 均返回 HTTP 200，内容与本地白名单构建相符。覆盖 14 个页面、两份 CSS、共享 JavaScript、笔记 JSON、站点地图、三条图标地址与角色图集。文本逐项统一换行后比较，二进制按 SHA-256 比对。界面检查 32/32、小织回归 65/65。[正式首页](https://fjnuslw.github.io/) · [笔记目录](https://fjnuslw.github.io/blog.html)
