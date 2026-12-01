# 网站规格与变更索引

先读 [网站基线](site.md)，再读当前变更。`AGENTS.md` 规定工作方法，spec 规定要交付的行为，tasks 记录实施进度，verification 保存验证结果。

| 变更 | 状态 | 范围 |
| --- | --- | --- |
| [首页、导航与笔记目录打磨](2026-12-01-interface-polish/spec.md) | 已验证（本地） | Kaggler 身份、中文字体与字号、首屏窗框、站内导航与三组阅读主题 |
| [让小织在首页带读](2026-12-01-companion-discovery/spec.md) | 已发布 | 首屏角色、两条带读路线、白色造型与配套的标签头像 |
| [小织，PC-98 网页桌宠](2026-12-01-pixel-companion/spec.md) | 已验证（本地） | 首页与共享顶栏的原创像素角色、站内向导与笔记推荐 |
| [个人网站全面重塑与实证内容更新](2026-11-27-site-overhaul/spec.md) | 已验证 | 全面换代为 PC-98 十六色固定视窗视觉与自托管 Fusion Pixel 12px 展示体；主线对齐 2026.11 论文、三段实习、Kaggle/蓝桥杯竞赛与 RepoSocratic 后训练，旧项目降级归档且保留原 URL 与 6 篇历史笔记 |
| [项目与研究内容更新](2026-10-25-content-refresh/spec.md) | 已取代 | 2026-10-25 内容刷新记录；已并入 2026-11-27 全面重塑，历史记录原样保留 |
| [流光墨彩：渐变标题与粒子纸面](2026-09-06-flowing-ink/spec.md) | 已取代 | 历史视觉版本（渐变标题与 Canvas 粒子层）；2026-11-27 由 PC-98 十六色固定视窗体系取代 |
| [数字花园：画册与空间展廊](2026-09-06-digital-garden/spec.md) | 已取代 | 历史结构与人设版本（3D 翻页画册与 Playground 展台）；保留路由兼容与历史记录 |
| [纸墨重排：去模板化视觉与动态细节](2026-09-ink/spec.md) | 已取代 | 已发布版本保留历史记录；内容边界沿用至今 |
| [蓝白交替与动态界面重整](2026-09-blue-white/spec.md) | 已取代 | 内容边界并入 2026-09-ink；视觉结论被用户否定，代码以检查点 commit 保留 |
| [2026-09 个人网站重构](2026-09-portfolio-renewal/spec.md) | 已取代 | 用户认为视觉不统一、动态不足；保留当时记录 |

小织当前的[任务](2026-12-01-companion-discovery/tasks.md)与[验收及发布记录](2026-12-01-companion-discovery/verification.md)覆盖首屏带读、白色版角色和标签头像。保留[首版桌宠验收](2026-12-01-pixel-companion/verification.md)供对照。工作台的[改版验收](2026-11-27-site-overhaul/verification.md)、`DESIGN.md` 与 `PRODUCT.md` 继续作为视觉和内容基线。

## 文档规则

1. 文件夹用 `YYYY-MM-short-name`；状态为草案、实施中、已验证、已取代。
2. 每项需求使用稳定 ID，描述触发条件、结果与失败边界。
3. 实现与需求冲突时先修改其中错误的一方，并记录原因；禁止勾选不成立的验收项。
4. 旧规范移至 `docs/archive/`，保留来源日期和替代关系；研究证据保留在 `paper_search/`。
5. 不为每次微小样式修改增加一套文档。新变更使用 [模板](templates/change.md)。
