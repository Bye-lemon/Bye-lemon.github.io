# Agent.md — 模型库维护手册

> 面向后续接手的 Agent（也给人看）。目标：不依赖思源，直接维护 Markdown；分类是**分面（facet）**结构，每个维度只回答一个问题。

## 1. 文件地图

| 路径 | 作用 |
| --- | --- |
| `source/_posts/*.md` | 文章源文件（Hexo 迁移而来） |
| `.github/ISSUE_TEMPLATE/` | Issue 模板：新增网站（`nav-add`）/ 论文笔记（`paper-note`）/ 新增模型（`model-add`），协作入口（见 §15） |
| `source/about/index.md` | 关于页数据（frontmatter 的 `timeline` / `now`） |
| `src/content.config.ts` | 内容集合 schema |
| `src/content/models/*.md` | 唯一数据源，一条模型一个文件，文件名即 slug |
| `src/data/model-taxonomy.json` | 词表与映射（字段顺序、枚举、旧值别名、HF pipeline 映射） |
| `scripts/refactor-models.mjs` | 旧版 `type + tags` → 分面字段；幂等 |
| `scripts/normalize-models.mjs` | 别名归一（类型/协议/作者/tags/日期），幂等 |
| `scripts/enrich-hf-models.mjs` | 从 Hugging Face API 补全语言/任务/许可/架构/热度 |
| `.cache/hf-models/` | HF API 缓存（已 gitignore） |
| `src/pages/models.astro` | 列表页（Tabulator 交互） |
| `src/pages/models.json.ts` | 列表页数据端点 |
| `src/pages/models/[...slug].astro` | 详情页 |
| `src/content/models/README.txt` | 给人看的快速上手（不含枚举全集） |
| `src/data/friends.ts` | 友链数据（industry / academic） |
| `src/data/aliases.ts` | 页面 H1 诗句 |
| `src/data/nav.yml` | 导航数据（分类 / 子分类 / 链接），唯一数据源（从 Navi 仓库迁移，Navi 不再维护） |
| `src/lib/tags.ts` | 标签 → 拼音 ASCII slug |
| `src/pages/nav.astro` | 导航页（152 条站点） |
| `src/pages/search.json.ts` | 搜索索引（文章 / 模型 / 导航） |
| `src/pages/rss.xml.ts` | RSS 全文输出 |
| `src/layouts/BaseLayout.astro` | 顶栏、搜索模态框、页脚 |
| `src/styles/global.css` / `models.css` | 全站样式 / 模型库样式 |
| `public/favicon.*` | 纸墨风格 favicon（svg / ico / png） |
| `docs/model-audit.md` | 模型数据审计报告 |
| `README.md` | 项目说明（给人看） |

**不要**再从思源导出覆盖这些文件；思源数据已经过时，反向导出会覆盖人工修正。

## 2. 数据模型（frontmatter）

字段顺序以 `model-taxonomy.json` 的 `fieldOrder` 为准。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `name` | string | 展示名，保持官方写法 |
| `category` | single | 粗粒度大类（见 §3） |
| `tasks` | multi | 任务，主任务放第一个 |
| `modalities_in` / `modalities_out` | multi | 输入 / 输出模态 |
| `languages` | multi | 自然语言能力，BCP-47 开放词表：常见语言有中文 label，其余代码直接展示；多语言用 `multilingual` |
| `domains` | multi | 领域/场景，和任务正交 |
| `role` | single | 基座 / 骨干 / 微调版 / 应用 / 智能体 / 奖励模型 |
| `architecture` | single | dense / moe / diffusion / transformer / cnn / rnn / ssm / hybrid |
| `training_stage` | multi | pretrained / sft / rlhf / dpo / distillation / continual |
| `access` | single | open-weights / open-source / api-only / gated |
| `status` | single | preview / stable / deprecated |
| `size_class` | single | 由参数量的上界推导：<1B / 1-10B / 10-100B / 100B-1T / >1T |
| `params` | string | 原始参数量文本，保留 0.2B~2B 这类区间 |
| `context_length` | number | 上下文长度（token），可选 |
| `family` | string | 家族/系列名（品牌词只放这里，不做 tag） |
| `base` | string | 基座模型 |
| `license` / `author` / `updated` | string | 许可、发布方、更新日期（YYYY-MM-DD） |
| `published` / `paper` | string | 发表情况 / 论文链接 |
| `link` | string | 权重或主页 |
| `hf_id` | string | `org/repo`，从 link 解析或 HF 补全 |
| `hf_collection` / `collection_models` | string / multi | HF 集合条目：集合 slug 与集合内全部模型 id（详情页列出） |
| `hf_org` / `org_models` | string / multi | HF 组织页条目：组织名与组织下全部模型 id（详情页列出） |
| `downloads` / `likes` / `hf_last_modified` | number/string | HF 热度与最后修改时间（自动） |
| `note` | string | 一句话备注，列表悬停显示 |
| `tags` | multi | **只放跨切概念**，最多 4 个；语言/任务/模态/领域都不许放这里 |

### 枚举全集

见 `src/data/model-taxonomy.json` 的 `fields`。新增值必须先加进 `canonical/values`，否则脚本会告警。

- **category**: language / vision / speech / multimodal / retrieval / generation / time-series / decision / world-model / data
- **tasks**: chat, text-generation, instruction, reasoning, code, math, translation, summarization, classification, ner, embedding, similarity, rerank, retrieval, qa, fill-mask, detection, segmentation, ocr, document-extraction, captioning, depth-estimation, asr, tts, vad, audio-generation, music, image-generation, video-generation, 3d-generation, forecasting, planning, reward-modeling, moderation, agent, tool-use
- **modalities_in**: text, image, video, audio, 3d, document, tabular, time-series
- **modalities_out**: text, image, video, audio, 3d, embedding, score, action, time-series
- **languages**: zh, en, ja, ko, fr, de, es, ru, ar, pt, it, multilingual, other
- **domains**: code, document, medical, finance, legal, science, education, ecommerce, security, gaming, music, robotics, autonomous-driving, industrial
- **role**: base, instruct, chat, backbone, finetune, application, agent, reward
- **architecture**: dense, moe, diffusion, transformer, cnn, rnn, ssm, hybrid, unknown
- **training_stage**: pretrained, sft, rlhf, dpo, distillation, continual
- **access**: open-weights, open-source, api-only, gated
- **status**: preview, stable, deprecated
- **size_class**: <1B, 1-10B, 10-100B, 100B-1T, >1T

## 3. 旧值映射（自动）

`scripts/refactor-models.mjs` 使用 `taxonomy.legacy`：

- 旧 `type`：LLM→language、CV→vision、Voice→speech、Similarity→retrieval、AIGC→generation、Decision→decision、BasicLM→language+role:base、Time Series Forecasting→time-series、World Model→world-model、DataScience→data
- 旧 `tags`：Vision→modalities:image；Japanese→languages:ja；IDP→domains:document + tasks:document-extraction/ocr；TTS→tasks:tts；Omni→multimodal；ASR→tasks:asr；Guard→tasks:moderation；Video→modalities:video；Code→domains:code；NMT→tasks:translation；Detection→tasks:detection；Backbone→role:backbone；Reward→tasks:reward-modeling；3D→modalities:3d；NER→tasks:ner；VAD→tasks:vad；Provence→family；其余未映射值保留到自由 `tags`

## 4. 标准工作流

### 4.1 新增一个模型

1. 在 `src/content/models/` 新建 `<slug>.md`（slug：小写、连字符、与 name 对应）：
```yaml
---
name: "DeepSeek-V3"
category: language
tasks: [chat, reasoning, code]
modalities_in: [text]
modalities_out: [text]
languages: [zh, en]
domains: [code]
role: chat
architecture: moe
training_stage: [pretrained, sft]
access: open-weights
status: stable
size_class: 100B-1T
params: "671B"
context_length: 128000
family: DeepSeek
base: ""
license: MIT
author: DeepSeek
updated: 2024-12-26
published: 技术报告
paper: https://arxiv.org/abs/2412.19437
link: https://huggingface.co/deepseek-ai/DeepSeek-V3
hf_id: deepseek-ai/DeepSeek-V3
downloads: ""
likes: ""
hf_last_modified: ""
note: "MoE 推理效率"
tags: []
---
备注正文（可选）
```
2. 运行 `npm run models:normalize`（别名与格式校验）
3. 运行 `node scripts/enrich-hf-models.mjs --write --only-missing`（补 HF 数据）
4. `npm run build` 后用 `npm run preview` 检查

### 4.2 批量修改

- 只改数据：编辑 md → `npm run models:normalize` → `npm run build`
- 改字段结构：先改 `model-taxonomy.json` 的 `fieldOrder/fields`，再写迁移脚本或扩展 `refactor-models.mjs`
- 新增枚举值：先加入 `fields.<field>.values`，再批量回填；`normalize` 会对未登记值告警

### 4.3 从 Hugging Face 富化

```bash
node scripts/enrich-hf-models.mjs            # dry-run
node scripts/enrich-hf-models.mjs --write    # 写入
node scripts/enrich-hf-models.mjs --write --only-missing --limit 50
node scripts/enrich-hf-models.mjs --write --refresh   # 忽略缓存
```

映射规则（见 `taxonomy.hf`）：

| HF 字段 | 写入 |
| --- | --- |
| `pipeline_tag` | `tasks` + `modalities_in/out`（映射表） |
| `tags: language:*` / `cardData.language` | `languages` |
| `tags: license:*` / `cardData.license` | `license`（仅空时） |
| `tags: base_model:*` | `base`（仅空时） |
| `tags: arxiv:*` | `paper`（仅空时） |
| `tags: moe/diffusion/...` + `config.architectures` | `architecture`（仅空时） |
| `gated` | `access`（gated / open-weights，仅空时） |
| `downloads` / `likes` / `lastModified` | 对应字段 |
| `collections` / 非 HF 链接 | 跳过并计入报告 |

- 修正规则：许可按 HF 覆盖（"other" 保留人工值）；非 Series 条目用 `safetensors.total` 精确参数量；VLM/音频模型的 category 会按 pipeline 纠正
- 镜像链接 `hf-mirror.com` 会转换为官方 `huggingface.co`；集合/组织页会解析成模型 id 列表（`collection_models` / `org_models`），详情页逐条列出；集合 404 时记为未解析
- 缓存：`.cache/hf-models/<org>__<repo>.json`；`--refresh` 强制重拉
- 限流：默认每个请求间隔 120ms；失败重试 2 次
- 私有/受限仓库：当前不发送 token；需要时加 `HF_TOKEN` 环境变量与 `Authorization` 头

## 5. 校验与 CI

本地提交前手工跑（其中只有最后一条 `npm run build` 会在 CI 里执行）：

```bash
node scripts/refactor-models.mjs --dry-run   # 结构迁移是否还有遗留
npm run models:normalize                     # 别名与格式（幂等，0 改动即通过）
node scripts/enrich-hf-models.mjs --dry-run  # HF 是否还有可补字段
node scripts/audit-models.mjs                # 生成 docs/model-audit.md（HF/集合/组织/未解析与差异）
npm run build
```

注意：

- `refactor-models.mjs` 默认 dry-run，加 `--write` 才写
- `normalize-models.mjs` 会打印每字段改动数和告警；告警必须在合并前清零
- 不提交 `.cache/`、`dist/`、`node_modules/`

CI 结构：

| 工作流 | 触发 | 做什么 |
| --- | --- | --- |
| `ci.yml` | push 到 `src` / PR → `src` | 只执行 `npm ci` → `npm run build`，不发布。只改文档的 PR 跳过构建，但 job 本身照常执行，必需检查一定会报告结果 |

正式发布由 Cloudflare Workers Builds 负责：监听 `src`，执行 `npm run build` → `npx wrangler deploy`，发布 `dist/`。

- `README.md`、`Agent.md`、`docs/**`、`.github/ISSUE_TEMPLATE/**` 的改动不触发 `src` 推送检查或 Cloudflare 发布
- 同一 PR 连续推送会取消旧检查（`cancel-in-progress`），只保留最新一次；`src` 上不取消
- `models:normalize` / `models:audit` 会直接改工作区文件，因此不进 CI，只在本地手动跑

### 5.1 依赖升级（尤其是 astro 大版本）

- **astro 7 起必须显式安装 `@astrojs/markdown-remark`**。astro 7 把默认 Markdown 处理器换成 Sätteri（`@astrojs/markdown-satteri`），`@astrojs/markdown-remark` 于是从默认依赖降为 peerDependency（`^7.3.0`）。本仓库 `astro.config.mjs` 用了 `remarkMath`、`rehypeKatex` 和三个自定义 rehype 插件，走的是 remark/rehype 管线，缺了就构建失败：
  `markdown.remarkPlugins ... which is no longer installed by default now that Sätteri is the default Markdown processor`
  修法：在 `package.json` 的 `dependencies` 里加 `"@astrojs/markdown-remark": "^7.3.0"`，版本跟随 astro 的 peer 范围。
- 顺带确认 `@astrojs/rss`、`@astrojs/sitemap` 是否支持目标大版本。
- **「构建通过」不等于没问题**：升级后比对 `dist`，页面总数与 `class="katex`、`<figure`、`astro-code`、`data-chapter` 这些标记的出现次数应与升级前完全一致；数量变了说明某个插件没接上（astro 5→7 实测 336 页、1482/37/173/188，全部一致）。
- CI 用的是 `npm ci`：改完依赖要先 `npm install` 更新 lock，再本地跑一次 `npm ci` + `npm run build`，两者都通过再提交（lock 与 `package.json` 不一致会直接让 CI 变红）。

## 6. UI 约定（给改页面的 Agent）

- 列表页从 `/models.json` 取数，表格用 Tabulator；筛选维度：`category/tasks/modalities_in/languages/domains/role/access`
- 多值字段用 chips 多选，单选字段用下拉；显示名一律取 `taxonomy.fields.*.values` 的中文 label
- URL 参数：`?q=&category=&tasks=&languages=&role=&=&page=`
- 详情页展示：分类、任务、模态、语言、领域、角色、架构、规模、上下文、许可、HF 热度、外链、基础模型
- 颜色按**固定枚举**映射（不要字符串哈希）
- 顶栏品牌固定 `Li Yingping`；导航用英文：`Articles / Archive / Models / Notes / Sites / Friends / About`，当前页斜体
- 页面 H1 用 `src/data/aliases.ts` 里的诗句，不再写页面名；`<title>` 保留「归档 · 李英平」这类原名
- 搜索是全局模态框（`⌘K` / 图标），不占新页面；结果分「文章」「导航」两组
- RSS 是顶栏图标（`/rss.xml`），页脚只留一行版权 + `Keep it simple and stupid.`
- 模型库右上角不再放「编辑数据 / 新增模型」入口

### 6.1 阅读版式（Tufte）

- 版式令牌：`--content: 42rem`（1440 宽下约 35 个汉字/行），旁注栏 `--note`；模型库/导航用 `body.wide` 保持 56rem，不要在阅读页放宽 `--content`
- 正文 19px / 行高 1.82（窄屏 17.5px / 1.86）；标题一律 ET Book 斜体衬线（Tufte 的声音）：页面级 h2 1.5rem，正文 h2 1.7rem + 上方细线，h3 1.34rem。中文没有真斜体，靠 `font-synthesis: none` 让它保持直立，用字号与留白分层，别为了“明显”改成无衬线或伪粗体
- 章节序号：`src/plugins/rehype-chapter-numbers.mjs` 给正文 h2 加 `data-chapter`（阿拉伯数字，ET Book 斜体老式数字）；`global.css` 在 ≥1280px 把序号悬挂到版心左侧页边，更窄时并入标题行；目录用同一套规则（`isChapterHeading`）在标题前显示序号
- 小字号一律用 `em` 相对正文（旁注/代码块/元信息 14–16px）。**不要用 `rem` 写小字**——`rem` 以 16px 为基准，会排到 11–12px
- 文字颜色只有三档：`--ink`（正文）、`--muted`（旁注/次要，9:1）、`--faint`（元信息，4.9:1，只用于小字标签，不要再调浅）
- 文章页 `article.post` 是两栏网格：正文在左，目录 `details.toc` 常驻右栏并 sticky；窄于 1100px 时目录折叠成整行入口。内联脚本负责：宽屏自动展开、窄屏点完关闭、以及滚动时给当前章节加 `aria-current` / `.is-active`
- 目录用 ET Book 衬线（和正文同一套声音）：「目录」标题是小字宽字距，条目衬线、序号为斜体老式数字；当前章节用 `aria-current` + 左侧朱红细线标出，不要改回无衬线小字
- 编号跳过：`Paper Information` / 参考文献 / 附录 / 致谢 / 传送门 / 相关链接，以及已手动编号的标题（`一、`、`1.`、`Step 1`）；可编号小节少于 2 个时不编号。想要「Chapter 1」字样，只改 `.post .prose h2[data-chapter]::before` 的 `content`
- 文章里出现 `.sidenote` / `.marginnote` 时，目录自动回到正文流，右栏让给旁注（`global.css` 的 `:has()` 规则）；有目录的文章，`.fullwidth` 不再溢出右栏
- 列表页（首页/归档/笔记/标签）用 `grid` 定宽日期列 5.8em，移动端日期在上；新增列表页沿用 `.post-list`
- 移动端顶栏：第一行「品牌 + 搜索/RSS」，第二行导航；不要再把图标塞回 `nav.site` 里
- 改完版式用浏览器（ego_*）在 1440 与 390 两个视口各截一张，确认正文行宽、目录、表格没有被挤压
- 全站共用一套角色：正文、标题、文章 meta、图注、边注一律衬线（ET Book + 霞鹜新致宋）；无衬线只留给模型库这类数据界面的控件与标签，以及 kbd/mono。**任何页面的小字都不低于 0.72rem（≈11.5px）**，移动端输入控件统一 16px（避免 iOS 聚焦放大）
- 列表型页面（友链、导航、归档）统一用「行 + 底部细线」的目录式排布，不用卡片边框；导航页桌面三栏、移动端单栏并隐藏右侧分类索引；导航页的搜索条、统计与右侧索引同样走衬线，筛选时索引不随空结果消失
- 模型库：`models.css` 的字号整体按 1.1–1.25 倍上移过一档，类别条去掉边框（当前项用朱红下划线），表格日期列 92px、chips 不换行；数据表允许横向滚动，但不许把字压到 11px 以下
- 模型详情页：标题下有 `model-byline` 一行（类别 · 作者 · 参数量 · 更新时间），字段表桌面两列、窄屏一列，值用衬线 15–16px
- 模型库移动端（≤767px）筛选收进「筛选」按钮：关键词与按钮同排，其余字段展开后才显示，按钮上的数字是已启用筛选项数；首屏要能直接看到表格
- 改完版式用浏览器（ego_*）在 1440 与 390 两个视口各截一张，确认正文行宽、目录、表格没有被挤压
## 7. 常见坑

1. **不要再从思源导出**：会覆盖 type/license/author 修正。
2. **标签混用**：`Vision`/`Japanese`/`TTS` 这类值已经拆进模态/语言/任务；新增自由 tag 前先问“它属于哪个维度”。
3. **品牌词不做 tag**：Series、Provence、GPT-OSS 等放 `family`/`name`。
4. **`series` 条目与单模型条目并存**：用量产系列时 `role` 可留空，但 `family` 必填，便于聚合。
5. **参数量区间**：`params` 保留原文（如 `0.2B~2B`），`size_class` 按上界推导。
6. **未来日期**：脚本只告警不修改；发现即回源确认。
7. **HF collections 链接**：不是模型仓库，脚本会跳过；请改成具体模型链接。
8. **空值允许**：不要为凑字段编造；筛选与统计会按实际覆盖展示。
9. **集合/组织页要解析成模型列表**：`huggingface.co/collections/...` 通过 Collections API 展开为 `collection_models`，组织页通过 `/api/models?author=` 展开为 `org_models`；详情页会全部列出。
10. **作者是品牌名，不是 HF org id**：`Meta/facebook`、`MongoDB/voyageai` 这类差异是正常的，不要机械合并。
11. **Series 条目保留区间参数量**：如 `100B~1T`，不要用单个 repo 的 safetensors 数值覆盖。
12. **astro 大版本升级后插件失效**：先查 `@astrojs/markdown-remark` 有没有显式声明，见 §5.1。

## 8. 迁移记录

- 2026-11：从思源 3.8.10 的 `模型库` 数据库（219 行 × 14 字段）导出为 Markdown；随后放弃思源维护。
- 旧 `type + tags` 已由 `refactor-models.mjs` 迁移为分面字段；`tags` 只保留未识别的跨切值。
- 数据来源与口径以本文件和 `model-taxonomy.json` 为准。

## 9. 命令速查

```bash
npm run dev                                      # 本地开发
npm run build                                    # 生产构建
npm run preview                                  # 预览构建结果

npm run models:refactor -- --dry-run             # 检查旧结构残留
npm run models:refactor -- --write               # 执行旧结构迁移
npm run models:normalize                         # 归一化 + 校验（幂等）
npm run models:enrich -- --dry-run               # 预览 HF 补全
npm run models:enrich -- --write                 # 写入 HF 数据
npm run models:audit                             # 生成 docs/model-audit.md
                                # 改了 markdown 插件（remark/rehype）后：先删 .astro 再 npm run build，否则读的是缓存
```


## 10. 友链（/friends/）

数据文件：`src/data/friends.ts`，页面：`src/pages/friends.astro`。固定顺序：**产业界在前，学术界在后**；两段都是一行一条的列表。

### 字段

| 字段 | 适用 | 说明 |
| --- | --- | --- |
| `name` | 全部 | 产业界写「XX的博客」；学术界写姓名（如 `李运恒`） |
| `url` | 全部 | 博客或主页地址 |
| `kind` | 全部 | `industry` / `academic` |
| `university` | academic | 机构中文名（可以不是大学），如 `南开大学`、`阿里巴巴` |
| `title` | academic | 职位：博士 / 研究员 / 讲师 / 副教授 / 教授 等 |

### 渲染规范

- **产业界**：只显示名字，例如 `叶老师的博客`、`爱宾的博客`、`炳君的博客`；**不加公司或方向介绍**。
- **学术界**：固定渲染为 `机构·姓名+职位`，例如：
  - `南开大学·李运恒博士`
  - `阿里巴巴·陈建川研究员`
- 姓名与职位之间不加空格、不加「的」，机构和姓名之间用 `·` 连接。

### 判定规则

1. **以论文为主打的学术主页归学术界**，即使作者在工业界（如阿里巴巴的研究员）；
2. 纯个人博客、工程博客、公司主页归产业界；
3. 必须打开对方主页确认机构与职位，不要凭印象填写；
4. 英文主页的 `Ph.D. Candidate` 对应 `博士`，`Researcher` 对应 `研究员`，`Assistant Professor` 对应 `助理教授`；
5. 机构名用中文，职位用中文；不确定时先归产业界，别编造。

### 新增一条

1. 打开主页，判断是「论文型学术主页」还是「博客」，记录机构与职位；
2. 在 `friends.ts` 追加对象（产业界只填 name/url/kind；学术界再填 university/title）；
3. `npm run build` 后访问 `/friends/`，确认两段顺序与格式。


## 11. 搜索与 RSS

### 全局搜索（模态框）

- 入口：顶栏放大镜图标，或 `⌘K` / `Ctrl+K`；不跳转页面
- 数据：`/search.json`（由 `src/pages/search.json.ts` 构建），包含文章、模型与**导航**三类
- 前端：动态加载 FlexSearch，按 token 检索；结果按「文章」「导航」分组，导航条目新标签页打开
- 关闭：`Esc`、点击遮罩或关闭按钮；打开时有焦点圈定
- `/search/` 重定向回首页，避免旧链接 404

### RSS

- `/rss.xml` 由 `@astrojs/rss` 生成，按日期倒序
- 每条包含 `content:encoded` 全文（`marked` 渲染 Markdown），以及标签与作者
- 自带 `lastBuildDate` / `ttl`，每次构建自动更新
- 入口是顶栏 RSS 图标；页脚不再放 RSS


## 12. 页面别名（诗句 H1）

页面 H1 使用与页面气质对应的诗句，源码在 `src/data/aliases.ts`：

| 页面 | H1 | 出处 |
| --- | --- | --- |
| 归档 | 旧书不厌百回读，熟读深思子自知 | 苏轼《送安惇秀才失解西归》 |
| 模型库 | 又如观武库，剑戟靡不有 | 李纲《唐工部员外郎杜甫》 |
| 笔记 | 旧学商量加邃密，新知培养转深沉 | 朱熹《鹅湖寺和陆子寿》 |
| 导航 | 天下有道，津梁通 | 李翱《赵州石桥铭》 |
| 友链 | 嘤其鸣矣，求其友声 | 《诗经·小雅·伐木》 |
| 关于 | 人生到处知何似，应似飞鸿踏雪泥 | 苏轼《和子由渑池怀旧》 |
| 标签 | 奇文共欣赏，疑义相与析 | 陶渊明《移居》 |
| 404 | 迷津欲有问，平海夕漫漫 | 孟浩然《早寒江上有怀》 |

规则：

- H1 只放诗句，不再写「归档」「模型库」这类页面名，也不加「英平的」前缀
- 浏览器标题（`<title>`）仍用「归档 · 李英平」这类原名，便于辨认与 SEO
- 首页 H1 保持「你的指尖，有改变世界的力量。」；文章/模型详情页 H1 保持标题/模型名
- 标签详情页 H1 用诗句，下方用一行「标签：X」说明当前标签
- 新增页面：在 `aliases.ts` 加诗句，并在页面 H1 引用


## 13. 站点约定

| 项 | 约定 |
| --- | --- |
| 品牌 | 顶栏 `Li Yingping`，页脚 `Li Yingping 2018 – 2026` |
| 导航 | 英文 `Articles / Archive / Models / Notes / Sites / Friends / About`；当前页斜体 |
| 图标 | 搜索与 RSS 都是线性 SVG，无文字 |
| 页面 H1 | 诗句别名（见 §12），不写页面名 |
| 标签 URL | 中文标签转拼音 ASCII（`src/lib/tags.ts`）；不要再用 `encodeURIComponent`，否则静态托管会 404 |
| 页脚 | 一行：CC BY 4.0 说明 + 年份 + `Keep it simple and stupid.` |
| favicon | 纸色底、墨色细框、墨色「李」、右上一点朱红 |
| 维护入口 | 不在页面上放入口，统一写进 `Agent.md` 与 `README.md` |


> **内容生成前核验**：任何会写入站点内容的任务（`nav-add`、`model-add`、`paper-note`、文案/说明更新）都必须先打开并读取目标源内容，用官方网页、模型页、论文/PDF/API 等一手来源核对名称、用途、分类、指标与结论。**不要仅凭 issue 正文、搜索摘要或模型记忆生成描述**；源内容无法访问或信息不足时，先在 issue 下说明并保持 open / 向用户确认，不要硬写。

## 14. 导航（/nav/）

数据文件：`src/data/nav.yml`，页面：`src/pages/nav.astro`。数据从 Navi 仓库（Hugo 导航站）迁移而来，沿用其 `webstack.yml` 格式；**Navi 仓库不再维护，`nav.yml` 是唯一数据源**。当前基线：7 个分类 / 18 个子分类 / 152 条网址（改动后若数量变化，顺手更新本节与 §1 的数字）。

### 数据结构

文件以 `---` 开头（YAML 文档起始标记，不要删）。两种形态可混用，但同一分类不要两者都有：

```yaml
# 形态 A：分类 → 子分类(term) → 链接
- taxonomy: AI 相关
  icon: far fa-gem fa-lg
  list:
    - term: AI 产品
      links:
        - title: ChatGPT
          logo: https://chatgpt.com/cdn/assets/favicon-eex17e9e.ico
          url: https://chat.openai.com/chat
          description: ''

# 形态 B：分类 → 直接挂链接（没有子分类）
- taxonomy: 常用推荐
  icon: far fa-star
  links:
    - title: GitHub
      logo: https://github.githubassets.com/favicons/favicon-dark.svg
      url: https://github.com/
      description: ''
```

字段规则：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `taxonomy` | 是 | 一级分类显示名，同时是右侧分类栏的分组名 |
| `icon` | 是 | Font Awesome 5 的 class；页面暂不渲染，保留以兼容 Navi 数据 |
| `list` | 二选一 | 子分类数组；与 `links` 互斥 |
| `links` | 二选一 | 链接数组；形态 B 时直接挂在分类下 |
| `term` | 形态 A 必填 | 子分类显示名 |
| `title` | 是 | 站点名，保持官方写法 |
| `logo` | 否 | **完整外链 URL** 的 favicon；为空或加载失败时卡片自动不显示图标。Navi 的本地 logo（只写文件名）规则不适用于本站 |
| `url` | 是 | `https://` 开头（历史遗留的少数 http 站点保持原样即可） |
| `description` | 否 | 一句话中文说明；同时用于卡片副标题与站内筛选；可为空字符串 |

**锚点规则（与 Navi 不同）**：`nav.astro` 直接用分类名生成锚点——直挂分类的 `id` = `taxonomy`，子分类的 `id` = `taxonomy-term`（明文中文，不是 md5）。**重命名 `taxonomy`/`term` 会改变锚点，旧的 `#hash` 深链全部失效**；除非用户明确要求，不要重命名已有分类。

### 编辑硬规则

1. 缩进 **2 空格，禁止 Tab**；只改目标条目，不要整文件重排、格式化、重排字段顺序（diff 越小越好审）。
2. 同一 URL 不重复收录。新增前先全文搜域名。
3. YAML 字符串里出现 `:`、`#`、`{`、`[`、`&`、`*`、`!` 等符号时加引号；描述里不要出现换行。
4. logo 优先官网 favicon 直链；官网取不到才用 `https://favicon.im/<域名>` 或 `https://a.favicon.im/<域名>`。**不要新增带哈希/版本号的 CDN 图片地址**（会随站点发版失效）。
5. 不要新增 URL 短链、返利/推广参数、需要登录才能判断真假的站点；不确定的域名先核实再收录。
6. `icon` 只用 Font Awesome **5 免费**图标；新分类不要与现有分类重名。

### 新增一个网站

1. 入口通常是 `nav-add` label 的 Issue（模板「新增网站」）：取 issue 里的网址、站点名、建议分类与说明。
2. 在 `nav.yml` 里找到最匹配的子分类（形态 A）或「常用推荐」（形态 B）；找不到合适的子分类就先向用户提案（在 issue 下评论），不要硬塞。
3. 按模板追加到该子分类**末尾**（或用户指定位置），默认不排序、不插队。
4. 字段顺序沿用邻居：`title` → `logo` → `url` → `description`（少数条目字段顺序不同，保持该条目自身风格，不要顺手改）。
5. 描述写一句中文，说明「这是什么/用来做什么」，不重复标题，尽量 ≤ 40 字；拿不准就留空 `''`。
6. `npm run build` 后用 `npm run preview` 检查 `/nav/`：新条目出现在正确分类下，页面顶部计数 +1，筛选能命中。
7. 提交信息示例：`nav: add Hugging Face Papers (close #N)`；提交后在 issue 下评论确认并关闭。

### 新增 / 调整分类

- 新分类追加到 `nav.yml` 末尾并补齐 `icon`；页面与分类栏自动生成，**无需改模板**。
- 需要子分类就用 `list`，扁平展示就用 `links`，不要两种混用。
- 重命名 / 合并 / 删除分类会破坏锚点与深链，**必须先得到用户确认**，并同步更新本节与 §1 的基线数字。
- 分类顺序就是页面与分类栏顺序；调整顺序会产生大 diff，非必要不做。


## 15. 论文 / 综述 / 技术报告笔记规范

根据一个 arXiv 链接、PDF 或技术报告生成符合本站模板的笔记。分析方法改编自 Agentero 项目的 `paper-reader` skill（致谢：poco-ai/Agentero），工具层已替换为本仓库的实现。文风向苏剑林「科学空间」看齐。

### 类型判定

先归到三类之一，写进 frontmatter 的 `kind`。骨架、元数据、自检都按类型走：

| kind | 判定 | 常见形态 |
| --- | --- | --- |
| `paper` | 提出一个方法 / 系统 / 数据集，并做实验验证 | 会议、期刊论文、arXiv preprint |
| `survey` | 不提出新方法，梳理一个领域的研究地图 | Survey、综述、Tutorial、领域回顾 |
| `report` | 机构随模型或系统发布的技术报告，重点是规格、训练与评测 | 大模型技术报告（DeepSeek-V3、Qwen3、Llama 4 这类）、system card、模型卡 |

判不准时看「有没有一个可复述的新方法」：有 → `paper`；只是组织和比较既有工作 → `survey`；主要在交代自己模型的规格、训练与评测 → `report`。

### 输入：GitHub Issue

- 协作入口是 GitHub Issue，不使用队列文件。三类模板对应三类维护任务：
  - `nav-add`「新增网站」→ 按 §14 处理
  - `paper-note`「论文笔记」→ 按本节处理
  - `model-add`「新增模型」→ 按 §4.1 处理（处理后同样在 issue 下评论并关闭）
- 从 issue 读取：**链接**、**类型**（论文 / 综述 / 技术报告）、**关注点或范围**。关注点必须在正文里回应；综述没有给范围时，先在 issue 下问清楚，不要擅自铺开整篇。
- 元数据不靠记忆：
  - arXiv → 官方 API（`export.arxiv.org/api/query?id_list=`）；
  - 期刊 / 会议页 → 官方页面；
  - 技术报告（很多只有官网 PDF 或 HTML）→ 官方页面或 PDF 首页，记录机构、版本、发布日期。
- 定时任务或值班 Agent 定期扫描 open 的 `paper-note` issue，逐条处理；失败就在 issue 下评论原因并保持 open。

### Frontmatter 模板

```yaml
---
slug: post-N            # 扫描现有 _posts 里最大的 post-N 编号 +1
title: 《论文英文原名》论文笔记
                        # 综述：XX 领域研究综述笔记
                        # 技术报告：《模型名》技术报告笔记
tags: [领域, 会议或机构]  # 如 [Re-ID, CVPR]、[LLM, DeepSeek-AI]
categories: 论文笔记
kind: paper             # paper | survey | report
abstract: '【会议+年份】 一作 et al.'
                        # survey：【期刊或会议+年份】一作 et al.
                        # report：【技术报告 · 机构】YYYY-MM
date: YYYY-MM-DD HH:mm:ss   # 生成当时的时间
---
```

### 正文骨架

三类共用「先问题、再内容、后评价」的语气，但章节不同。**不要拿 paper 的骨架硬套 survey / report**。

#### paper

| 段落 | 约束 |
| --- | --- |
| `## Introduction` | 固定。背景 → 领域顽疾 → 前人方案的 bottleneck → 本文动机与切入点，配框架图 |
| `## Methodology` | 固定。开头先给 **Overview**（占本节 1/3~1/2 篇幅，建立全局理解），随后按 `###` 逐模块讲解，**论文 Method 章节的每个模块都不许遗漏** |
| `## Experiments` | 可选。论文有实验就写：实验设置、关键数字用表格对比 Baseline、按 Ablation 做归因分析 |
| `## Conclusion` | 可选。局限与展望；论文未明确讨论就写 "Not explicitly discussed in paper" |
| `## Paper Information` | 固定。GB/T 引用 + Paper 链接 + Code 链接（没有 Code 就不写该行） |

#### survey

| 段落 | 约束 |
| --- | --- |
| `## Introduction` | 这份地图解决什么问题：领域为什么碎、既有综述缺什么、本文的覆盖范围与时间窗 |
| `## 研究地图` | 3–5 条主线，不要几十篇平铺。每条讲清问题设定、代表工作、方法差异、演进关系；最后用一张 taxonomy 表或图收口 |
| `## 评估口径` | 常用数据集、指标、评测协议；写清「不同论文的数字为什么不能直接横比」 |
| `## 开放问题` | 作者列出的和笔者认为缺的分开写，不要把两者混成一段 |
| `## Survey Information` | 覆盖范围（年份、会议、检索方式）、**明确没覆盖的部分**、GB/T 引用 |

篇幅红线：综述按「主线 + 代表工作」写，不逐篇复述；一篇 100 页的综述写成 8000 字以内，宁可少写几条线，也不要把摘要拼成目录。

#### report（大模型技术报告）

| 段落 | 约束 |
| --- | --- |
| `## 概览` | 模型定位与代际关系、发布日期、规模 / 上下文 / 许可、相对上一代的关键变化 |
| `## 架构与预训练` | 架构改动、数据（token 量、配比、截止时间）、tokenizer、长上下文；只写影响复现或理解能力边界的部分 |
| `## 后训练` | SFT / RL / 蒸馏流程、奖励模型、数据来源；报告没写的直接写「报告未披露」，不要用博客或传闻补 |
| `## 评测` | 基准表必须带口径：shot 数、是否厂商自测、对比对象的版本。区分「报告自报」与「第三方复现」，不要写成客观排名 |
| `## 工程与成本` | 可选。集群规模、并行策略、精度（FP8/FP4）、吞吐与成本，只在报告给了数字时写 |
| `## 局限与安全` | 报告自己承认的局限与安全 / 对齐说明；没有就写「报告未讨论」 |
| `## Report Information` | 机构、版本与日期、官方链接、许可、HF 模型卡；GB/T 引用用 `[R]` 或 `[EB/OL]` |

### 引用与出处

| 类型 | 末节标题 | GB/T 7714 常用类型 |
| --- | --- | --- |
| paper | `## Paper Information` | `[C]` 会议 / `[J]` 期刊 / `[EB/OL]` 预印本 |
| survey | `## Survey Information` | `[J]`（如 ACM Computing Surveys）/ `[EB/OL]` |
| report | `## Report Information` | `[R]` 技术报告 / `[EB/OL]` 官网 PDF |

- 综述里转引自别的论文的图或结论，图注写「引自 [X]」并给链接，不要让人误以为是你复现的。
- 报告里的每个关键数字都要能追到「哪张表、什么口径、谁测的」；厂商自测和第三方并列写。

### 分析方法（红线）

1. **反幻觉**：论文中未明确说明的细节（训练超参数、硬件型号等），必须写 "Not explicitly specified in text"，严禁编造。
2. **详略与原文成正比**：作者重点呈现的创新点详细阐述，原文简略的部分不灌水；严禁生搬硬套某一类论文的分析模板。
3. **先物理意义，后公式**：遇到数学公式先解释它要表达什么，再给出公式，并逐一解释变量含义。
4. **图文对应**：在论述与论文配图之间建立对应关系，关键图（尤其主图 Figure 1/2 的 pipeline）必须贴出并配合讲解。
5. **按类型反幻觉**：paper 写 "Not explicitly specified in text"；survey 写「该文未展开，见原始论文」；report 写「报告未披露」。共同点是缺失就说缺失，不许用常识补洞。
6. **综述的二手信息**：区分「综述作者的观点」与「原论文的结论」；转述标出处，不把综述的概括当成一手事实。
7. **报告的数字口径**：每个关键数字都要能追到「哪张表、什么 shot、谁测的」；厂商自测与第三方复现并列写，不写成客观排名。

### 文风（向科学空间看齐）

- 从问题与直觉出发，不从定义出发；先讲「为什么需要它」，再讲「它是什么」。
- 推导不跳步：原文里「不难发现」「显然」式的省略，要展开成读者能跟着走的步骤。
- 个人评论、类比和吐槽**直接写进正文**（这是本站风格），但要用「笔者认为」这类措辞与论文原作者的观点区分开。
- 中文行文，术语保留英文（简写与论文保持一致）；专业但亲切，像导师讲课，杜绝学术八股。

### Tufte 排版机制

本站是 Tufte 式排版（`global.css` 已实现），生成笔记时必须利用旁注机制：

| 机制 | 语法（Markdown 里直接写 HTML） | 用途 |
| --- | --- | --- |
| 带编号旁注 | `<span class="sidenote-number"></span><span class="sidenote">…</span>` | **概念解释**（术语、背景知识）与**引用来源**（某结论出自论文哪一节/哪篇相关工作） |
| 无编号旁注 | `<span class="marginnote">…</span>` | 简短的补充说明；也可内嵌小图当旁图 |
| 通栏 | `<div class="fullwidth">…</div>` | 宽表格、多图并排 |

使用原则：

- 主线正文保持连贯；概念解释和引用来源放旁注，评论放正文（见文风一节）。
- 旁注的编号 span 与内容 span 必须成对出现、标签闭合。
- 窄屏（<1100px）下旁注退化为行内左边框块，所以每条旁注必须能独立读懂，不依赖「如右栏所示」这类指代。
- 正文图用标准 `![描述](url)`，图片外链到图床（见流水线）。
- **图片说明统一交给构建**：`rehype-figures.mjs` 会把独占一段的图片包成 `<figure>`；说明取自 alt（≥ 40 字或以上 `Figure/图/表 + 编号` 开头）或图片后紧跟的一行 `图 1：…`，转成 `<figcaption>` 并把 `图 1` 做成小字标签。不要在 Markdown 里手写 `<figure>`。
- 图注用中文、一句话说清「这张图在讲什么」，不要重复正文；图里的英文说明如果已经烧进图片，就不要在 alt 里再抄一遍。
- **图注里要写公式（`$...$`）时，必须用「图 N：…」段落形式**：它会作为真正的段落交给 remark-math，KaTeX 才能渲染；写进 alt 的 `$` 会被解析器吃掉，只剩 `n_{tr}` 这样的纯文本。

### 流水线

1. 扫描 open 的 `paper-note` issue，取 issue 里的链接与「关注点」备注；arXiv 链接调官方 API 取元数据。
   同时读取 issue 里的**类型**（论文 / 综述 / 技术报告）与**范围**；元数据按来源取：arXiv API、期刊页、官方 PDF 或 HTML。
2. 下载 PDF，提取正文；用 PyMuPDF 抠出框架图与关键实验图。
3. 图片 push 到图床仓库 `Bye-lemon/Pictures`，路径 `papers/<arxiv-id>/fig-N.png`（非 arXiv 论文用 slug 代替 arxiv-id），正文引用 `https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/<arxiv-id>/fig-N.png`。
4. 按本节约定的骨架、红线、文风与排版机制生成笔记。
   骨架按 `kind` 选：`paper` / `survey` / `report` 三张表，不要混用。
5. 自检清单（全部通过才提交）：
   - [ ] frontmatter 字段齐全，能通过 `src/content.config.ts` 的 posts schema
   - [ ] `slug` 与现有文章不冲突（扫描 `post-N` 最大值 +1）
   - [ ] 公式用 `$...$`（行内）/ `$$...$$`（行间，独占一行且上下空行），KaTeX 可渲染；**不要**用旧文里的 `$$$`（Hexo 遗留）
   - [ ] 所有图片链接可访问
   - [ ] sidenote / marginnote 的 HTML 标签配对闭合
   - [ ] 未明确说明的细节已标注 "Not explicitly specified in text"
   - [ ] `kind` 与骨架匹配：survey 有「研究地图 + 范围声明」，report 有「概览 + 报告信息」
   - [ ] 综述转引的图/结论标了出处；报告的关键数字带了口径（shot / 自测或第三方）
   - [ ] 缺失信息的措辞与类型一致（论文 / 综述 / 报告三套）
6. 直接 commit 到 `src` 分支，提交信息 `post: add <名称> 论文 / 综述 / 技术报告笔记 (close #N)`；随后在 issue 下评论生成的文章链接并关闭 issue。
7. 汇报：生成了什么、图片几张、哪些地方拿不准（作者单位、会议信息等）。

## 16. Markdown 版式速查（构建自动完成）

写文章只用普通 Markdown + 少量 HTML，下面这些效果都由构建时自动生成，**不要手写**：

| 你写的 | 构建后 | 说明 |
| --- | --- | --- |
| `## 标题` | 章节标题（ET Book 斜体）+ 上方细线 + 页边序号 | 自动编号并进目录；`Paper Information`、参考文献、附录、致谢、传送门等不编号；已有 `一、`、`1.`、`Step 1` 的标题不再加号；可编号小节少于 2 个时不编号 |
| `### 小节` | 小节标题（1.34rem） | 进目录第二级 |
| `![](url)` | `<figure>` + `loading=lazy` | 只有「独占一段」的图片会被包成 figure，正文里的行内小图保持原样 |
| `![长说明](url)` | `<figure><figcaption>` | alt ≥ 40 字，或以 `图 1：` / `Figure 1:` 开头时才当图注；短 alt 只作无障碍文本 |
| 图片后一行 `图 1：说明` | `<figcaption>` | **推荐写法**；说明里的 `$...$` 会渲染成公式 |
| `$x$` / `$$x$$` | KaTeX | 行内 / 行间；行间公式独占一行、上下空行 |
| 表格 | 自动套 `.table-wrap`，可横向滚动 | 宽表不用手写容器；确实要越过正文宽度时用 `<div class="fullwidth">` |
| `<span class="sidenote-number"></span><span class="sidenote">…</span>` | 右栏带编号旁注 | 窄屏退化为行内块；文章里出现旁注时目录自动回到正文流 |
| `<span class="marginnote">…</span>` | 右栏无编号旁注 | 同上 |
| `<div class="fullwidth">…</div>` | 通栏 | 有目录时不再溢出右栏 |
| `> 引用` | 左侧细线的引文（不倾斜） | 中文斜体是伪斜，引文统一直立 |
| 代码块（` ```lang `） | Shiki 浅色高亮 | 行内代码用反引号即可 |

规则：

- 目录由页面自动生成（h2/h3），不手写、不维护；宽屏常驻右栏并随滚动高亮当前章节，窄屏折叠成整行入口。
- 章节序号、图注、表格容器、图片懒加载都由 `src/plugins/*.mjs` 处理。要改行为就改插件，不要在正文里补 HTML。
- 改了 `remark`/`rehype` 插件后，先删 `.astro` 再构建，否则读到的是缓存里编译好的旧内容。
- 新增排版元素时，先在 `global.css` 里定义角色（字号用 `em`，颜色只用 `--ink` / `--muted` / `--faint`），再写一篇样例文章验证。
