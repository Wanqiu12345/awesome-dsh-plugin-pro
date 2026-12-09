# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-09**
- 快照日期 / Snapshot date: **2026-12-09 (UTC)**
- 待审核 / Pending: **445**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **90**
- Star 异常增长 / Star-growth alerts: **8** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **23**

审核决定记到数据文件后运行 `node scripts/merge.mjs` 生效：

- 通过 → 加入 [data/approved.json](../approved.json)（`"owner/name": "YYYY-MM-DD"`）
- 剔除 → 加入 [data/curated.json](../curated.json) 的 `excluded_repos`，理由只写「不是 DSH 插件 + 它是什么」，并同步从 `approved.json` 移除
- 只进目录、不进榜单 → 加入 `approved.json` + `curated.json` 的 `leaderboard_exclusions`（仅限制 Star 排行榜，不影响正规插件进入下游市场）
- desktop 客户端 / 桌面壳 / 启动器 → `leaderboard_exclusions` + `market_exclusions`（TOP200 与下游市场都不出现）
- market 类（插件市场、商店、技能商城、内置市场的桌面端等）→ `leaderboard_exclusions` + `market_exclusions` 留底（市场不能包含市场）
- 其余非插件形态（手册教程、Docker、VS Code 扩展、配套工具等）与无安装路径的通用工具 → `excluded_repos` 整体剔除（同步从 `approved.json` 移除）
- 目录站 / awesome-list / 榜单站（如 `awesome-dsh-plugin*` 系列）→ `excluded_repos` 整体剔除，不留目录
- Star 异常增长（见告警节）→ 先做增强分析；热度并非来自 DSH 插件本身时，核准也加入 `leaderboard_exclusions`

完整约定见 [data/review/README.md](./README.md)。

Record decisions in the data files, then run `node scripts/merge.mjs`:

- Approve → add to [data/approved.json](../approved.json) (`"owner/name": "YYYY-MM-DD"`)
- Exclude → add to `excluded_repos` in [data/curated.json](../curated.json) — the reason just states "not a DSH plugin + what it is" — and remove it from `approved.json`
- Catalog-only (off the board) → add to `approved.json` + `leaderboard_exclusions` in `curated.json` (applies to the Star board only; genuine plugins can still reach the downstream market)
- Desktop client / shell / launcher → `leaderboard_exclusions` + `market_exclusions` (absent from both TOP200.md and the downstream market)
- Market class (plugin market, store, skill mall, desktop with a built-in market) → `leaderboard_exclusions` + a `market_exclusions` backstop entry (the market cannot include another market)
- Other non-plugin forms (handbooks, Docker, VS Code extensions, companion tooling) and generic tools without a DSH install path → `excluded_repos` outright (also removed from `approved.json`)
- Directory sites / awesome-lists / leaderboards (e.g. the `awesome-dsh-plugin*` family) → `excluded_repos` outright
- Star-growth alerts (see the section below) → extra analysis first; if the stars are not from the DSH plugin itself, approve into `leaderboard_exclusions` as well

See [data/review/README.md](./README.md) for the full convention.

## ⚠️ Star 异常增长 / Star-growth alerts

**审查员请先看本节。** 对照上一份快照，把「一天内 +100★」「单日净减 ≥100★」或「突然进入 / 大幅跃升榜单」的仓库单独列出。这些条目**必须做增强分析**后再决定，不要只看 README 就核准进榜。

**Reviewers: start here.** Repositories that gained ≥100 stars in one snapshot interval, that lost ≥100 stars in one interval (GitHub clawing back farmed stars), or that would suddenly appear on / leap up the star board. Do extra analysis before approving them onto the board — a README check is not enough.

对比上一份快照 **2026-12-08** / vs previous snapshot **2026-12-08**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **8**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [Primordial-Order/dsh-tianshu-tui](https://github.com/Primordial-Order/dsh-tianshu-tui) | 待审 / pending | 323 | +0 | 17 | 117d | 待审高星 | 核准即榜 #107 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 96075 | +353 | 2757 | 75d | 日增百星 | 日增 +353★；已不进榜单 |
| ⚠️ [dataelement/dsh-desktop](https://github.com/dataelement/dsh-desktop) | 已核准 / approved | 19817 | +336 | 714 | 117d | 日增百星 | 日增 +336★；已不进榜单 |
| ⚠️ [kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) | 已核准 / approved | 12760 | +299 | 1403 | 1114d | 日增百星 | 日增 +299★；已不进榜单 |
| ⚠️ [openartifactsai/open-artifacts](https://github.com/openartifactsai/open-artifacts) | 已核准 / approved | 1349 | +140 | 120 | 21d | 日增百星 | 日增 +140★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 19231 | +120 | 1915 | 211d | 日增百星 | 日增 +120★；已不进榜单 |
| ⚠️ [Minglink/dsh-jailbreak-workflow](https://github.com/Minglink/dsh-jailbreak-workflow) | 已核准 / approved | 2476 | +115 | 751 | 37d | 日增百星 | 日增 +115★ |
| ⚠️ [nexu-io/open-design](https://github.com/nexu-io/open-design) | 已核准 / approved | 111566 | +113 | 12564 | 224d | 日增百星 | 日增 +113★；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `2151649856sjs-create/joycode-proxy` → `jin-shuo/joycode-proxy` — owner changed — transfer needs review
- `2151649856sjs-create/qoder-proxy` → `jin-shuo/qoder-proxy` — owner changed — transfer needs review
- `azurekyrielight/dsh-mingyuanhu` → `LzuMxn/dsh-mingyuanhu` — owner changed — transfer needs review
- `dkjsiogu/dsh-file-path` → `dkjsiogu-lab/dsh-file-path` — owner changed — transfer needs review
- `dkjsiogu/dsh-path-browser` → `dkjsiogu-lab/dsh-path-browser` — owner changed — transfer needs review
- `huiliyi37/dsh-tianshu-tui` → `Primordial-Order/dsh-tianshu-tui` — owner changed — transfer needs review
- `lau4tin1/dsh-skill-router` → `ttianyu2/dsh-skill-router` — owner changed — transfer needs review
- `manbaout-08/dsh-purge` → `Jackson-118/dsh-purge` — owner changed — transfer needs review
- `mux9056-bot/dsh-theme` → `xiabanxueai/dsh-theme` — owner changed — transfer needs review
- `william-jin-cmu/dsh-artifact` → `williamjinq/dsh-artifact` — owner changed — transfer needs review
- `william-jin-cmu/dsh-companion` → `williamjinq/dsh-companion` — owner changed — transfer needs review
- `william-jin-cmu/dsh-evolve` → `williamjinq/dsh-evolve` — owner changed — transfer needs review
- `william-jin-cmu/dsh-global-launcher` → `williamjinq/dsh-global-launcher` — owner changed — transfer needs review
- `william-jin-cmu/dsh-native-runtimes` → `williamjinq/dsh-native-runtimes` — owner changed — transfer needs review
- `william-jin-cmu/dsh-screen` → `williamjinq/dsh-screen` — owner changed — transfer needs review
- `william-jin-cmu/dsh-stickers` → `williamjinq/dsh-stickers` — owner changed — transfer needs review
- `william-jin-cmu/dsh-vision` → `williamjinq/dsh-vision` — owner changed — transfer needs review
- `easyjoy-technologies/omnifire-dsh-plugin` → `NiceMatrix-Technologies/omnifire-dsh-plugin` — owner changed — transfer needs review
- `edsml-jz2321/quotemem` → `QuoteMem/QuoteMem` — owner changed — transfer needs review
- `william-jin-cmu/cetus` → `williamjinq/cetus` — owner changed — transfer needs review
- `Morpho0610/dsh-bilibili` — identity change: repository id 1480241457 → 1487972900 under the same slug — approval needs review
- `WindowsNoEditor/dsh-plugin-deepseek-unrestricted` — identity change: repository id 1483078672 → 1488143656 under the same slug — approval needs review
- `WindowsNoEditor/dsh-plugin-deepseek-unrestricted` — identity change: repository id 1483078672 → 1488143656 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [Primordial-Order/dsh-tianshu-tui](https://github.com/Primordial-Order/dsh-tianshu-tui) ⚠️ | 323 | 2026-08-13 | 2026-12-08 | 官方 DeepSeek Harness 的交互式终端 UI 插件：自研 ANSI 极简交互渲染、流式 Markdown/工具卡、16+ 主题、slash 命令与选择器、输入历史与本地偏好持久化、LSP 诊断、memory记忆，很丝滑的开发体验。 |
| 2 | [williamjinq/cetus](https://github.com/williamjinq/cetus) | 153 | 2026-06-27 | 2026-12-08 | One macOS app for Claude Code, Codex, and every agent runtime you use — scheduled runs, global hotkey launcher, per-run git worktrees, one review board. |
| 3 | [01men/ybkkasi](https://github.com/01men/ybkkasi) | 106 | 2026-10-13 | 2026-12-08 | One control plane for every AI asset — MCP servers, skills, agents, model gateways, AI apps, NAS. Self-hosted ledger with lifecycle state machine, 94 permission points, department × agent × skill cost attribution, audit trail. MIT, zero runtime deps (Node 22 + node:sqlite). 企业 AI 资产治理。 |
| 4 | [jihe520/agent-graph](https://github.com/jihe520/agent-graph) | 103 | 2026-11-04 | 2026-12-08 | 把 ADE（agent 开发环境）的主交互元素从「会话」换成「git graph」的一次交互探索 |
| 5 | [regrevia/Oxrail](https://github.com/regrevia/Oxrail) | 87 | 2026-09-04 | 2026-12-09 | Strong agent. Short leash |
| 6 | [williamjinq/dsh-vision](https://github.com/williamjinq/dsh-vision) | 31 | 2026-08-05 | 2026-12-08 | dsh 插件：给纯文本 DeepSeek 加视觉——view_image 工具桥接任意 OpenAI 兼容 VLM（默认智谱免费档，实测 4 厂商 10 模型） |
| 7 | [williamjinq/dsh-stickers](https://github.com/williamjinq/dsh-stickers) | 26 | 2026-08-08 | 2026-12-08 | DSH WebUI sticker plugin for bidirectional user and agent reactions |
| 8 | [qianyu0620/Privacy-Policy-Checker](https://github.com/qianyu0620/Privacy-Policy-Checker) | 15 | 2026-11-04 | 2026-12-08 | 公众号/生活号隐私政策合规检测：97 项逐项判定、人工实测待办、符合模板的 Word 报告与 Excel 汇总表。可独立运行（本地 Web UI），也是 DeepSeek Harness 插件。 |
| 9 | [williamjinq/dsh-evolve](https://github.com/williamjinq/dsh-evolve) | 13 | 2026-08-06 | 2026-12-08 | 自进化插件：agent 在 session 内随对话给自己长出/剪掉能力 —— evolve_add 热挂载持久化 cordis 插件（下一 step 工具即可见），evolve_remove 可逆卸载，重启自动恢复 |
| 10 | [Jackson-118/dsh-purge](https://github.com/Jackson-118/dsh-purge) | 12 | 2026-11-04 | 2026-12-08 | Permanently delete DeepSeek Harness sessions and workspaces — real disk deletion, right in the session menu. |
| 11 | [Ralirael/dsh-life-planner](https://github.com/Ralirael/dsh-life-planner) | 10 | 2026-11-19 | 2026-12-08 | DSH Desktop 的任务计划 + 学习模式插件：任务树、日历、看板、学习知识库、错题与习惯（本地 SQLite） |
| 12 | [zaki-zeyi/dsh-follow](https://github.com/zaki-zeyi/dsh-follow) | 6 | 2026-11-02 | 2026-12-09 | 你关注的，才是重要的！一句话设定主题，每日追踪全网动态。微信飞书自动推送，结构化沉淀情报库。 |
| 13 | [Stijnus/dsh-workspace-studio](https://github.com/Stijnus/dsh-workspace-studio) | 5 | 2026-10-25 | 2026-12-09 | Move and organize DeepSeek Harness conversations across workspaces. Copies history to the target workspace and archives the original. |
| 14 | [YunAxis/dsh-desktop-notify](https://github.com/YunAxis/dsh-desktop-notify) | 5 | 2026-08-29 | 2026-12-08 | 为DSH会话事件推送桌面通知 |
| 15 | [zhiyuanvision-lang/BothPage](https://github.com/zhiyuanvision-lang/BothPage) | 5 | 2026-12-03 | 2026-12-09 | Local Markdown + Git notes co-maintained by devs, ML researchers &amp; AI agents right in your IDE. |
| 16 | [zhiyuanvision-lang/KeepFix](https://github.com/zhiyuanvision-lang/KeepFix) | 5 | 2026-12-04 | 2026-12-09 | AI refactor &amp; bugfix regression guard: coding agents routinely delete odd-looking edge-case fixes during refactors. KeepFix mines Git bugfixes, warns agents before edits, and flags broken guards inline in your IDE—100% locally. |
| 17 | [zhiyuanvision-lang/WarmPass](https://github.com/zhiyuanvision-lang/WarmPass) | 5 | 2026-12-04 | 2026-12-09 | AI Context &amp; Session Memory · WarmPass (AI 上下文与对话记忆同步) — Skip cold starts and 100k-token chat pastes across Cursor, Claude Code, Codex, VS Code, DeepSeek Harness &amp; Antigravity via &lt;1,500-token local capsules. |
| 18 | [Arrosam/dsh-fishball](https://github.com/Arrosam/dsh-fishball) | 4 | 2026-10-11 | 2026-12-08 | Fishball: an always-on personal assistant session for DeepSeek Harness. It gathers and sorts information, hands work to other sessions, and never writes local files. |
| 19 | [williamjinq/dsh-companion](https://github.com/williamjinq/dsh-companion) | 4 | 2026-08-05 | 2026-12-08 | Archived dsh edition — moved to https://github.com/drewnekota/cetus |
| 20 | [zhiyuanvision-lang/WireDag](https://github.com/zhiyuanvision-lang/WireDag) | 4 | 2026-12-04 | 2026-12-09 | Visual modular workflow &amp; polyglot DAG for coding agents: skip fragile glue scripts and full reruns. Wire SQL, Python, C++, Rust, Go &amp; Shell modules with 0.0s Arrow caching, 1s A/B replay, and contract/leakage checks—100% locally. |
| 21 | [hongmaple0820/dsh-plugin-pack](https://github.com/hongmaple0820/dsh-plugin-pack) | 3 | 2026-11-16 | 2026-12-08 | DeepSeek Harness: Everything is a Plugin. |
| 22 | [sanjusss/ssh-persistent](https://github.com/sanjusss/ssh-persistent) | 3 | 2026-09-24 | 2026-12-08 | SSH 长连接管理:直连/跳板机/堡垒机统一入口,命令与文件传输复用同一条连接,适合人工排查和 AI agent 调用 |
| 23 | [Shijx1024/dsh-drama-player](https://github.com/Shijx1024/dsh-drama-player) | 3 | 2026-11-29 | 2026-12-09 | Hongguo short dramas in the DeepSeek Harness sidebar · DSH 会话右侧栏红果短剧播放器 |
| 24 | [StarCried/starlite-desktop](https://github.com/StarCried/starlite-desktop) | 3 | 2026-08-18 | 2026-12-09 | A lightweight Windows VRM desktop companion for DeepSeek Harness (DSH), Codex, and Antigravity (local &amp; Remote SSH), with animation mapping, multi-agent switcher, and interactive bubbles. |
| 25 | [ttianyu2/dsh-skill-router](https://github.com/ttianyu2/dsh-skill-router) | 3 | 2026-09-14 | 2026-12-09 | An automatic skill router for deepseek harness |
| 26 | [xiabanxueai/dsh-theme](https://github.com/xiabanxueai/dsh-theme) | 3 | 2026-08-17 | 2026-12-08 | DeepSeek Harness 主题插件 · 30 款即插即用主题（零依赖 DSH 客户端插件 + 独立 CSS）/ 30-theme pack for DeepSeek Harness web UI |
| 27 | [YZz-S/dsh-billing-balance](https://github.com/YZz-S/dsh-billing-balance) | 3 | 2026-08-15 | 2026-12-09 | DeepSeek Harness (dsh) 余额与套餐额度插件：Web GUI 三处显示 DeepSeek API 余额、火山方舟 Coding/Agent Plan、OpenCode Go、CommandCode 的 5h/周/月额度与重置倒计时。 |
| 28 | [Bowen-tagsys/dsh-research-kit](https://github.com/Bowen-tagsys/dsh-research-kit) | 2 | 2026-12-07 | 2026-12-09 | Sanitized DeepSeek Harness (DSH) research &amp; engineering workflow kit, persona rules loop, skills, and plugins |
| 29 | [clevali/dsh-guidedog](https://github.com/clevali/dsh-guidedog) | 2 | 2026-12-07 | 2026-12-08 | Transparent vision bridge for text-only DeepSeek Harness models: an image-capable model describes images, the selected model answers, and every bridged reply discloses who saw what. |
| 30 | [ikashana/dsh-compaction-ggrc](https://github.com/ikashana/dsh-compaction-ggrc) | 2 | 2026-12-07 | 2026-12-08 | Gauge-Guided Reversible Compaction (GGRC): prefix-KV-cache-preserving, model-controlled, zero-deadlock context compaction plugin for DeepSeek Harness. |
| 31 | [Junt184/dsh-cot-markdown-export](https://github.com/Junt184/dsh-cot-markdown-export) | 2 | 2026-12-08 | 2026-12-08 | DSH plugin: right-click a Session to download its full conversation, including the agent's chain of thought, as Markdown |
| 32 | [LLL-lyh0/dsh-continue-guard](https://github.com/LLL-lyh0/dsh-continue-guard) | 2 | 2026-10-27 | 2026-12-09 | DeepSeek Harness (dsh) plugin: one-click continue for interrupted sessions, one-click handoff into a fresh session in the same workspace, and adaptive work snapshots committed to git with model-written messages. |
| 33 | [mark-qtech/dsh-pixel-world](https://github.com/mark-qtech/dsh-pixel-world) | 2 | 2026-12-06 | 2026-12-08 | DeepSeek Harness 16-bit 像素桌面宠物（桌宠）与多代理置顶控台：会话与子代理 1:1 变小人打工（桌角小窗审批提醒 · Y 键准奏放行 · S 键插话纠偏 · 御书房批折子/海底捞甩面/修仙渡劫等 24 套像素世界 · 零 Key 让 DS 造新世界 · 像素打工日报海报 &amp; GIF） |
| 34 | [MCviseron/dsh-stm32-toolchain](https://github.com/MCviseron/dsh-stm32-toolchain) | 2 | 2026-10-23 | 2026-12-09 | dsh端的stm32一键配置总管 |
| 35 | [nobodysniper18/dsh-qmt-workbench](https://github.com/nobodysniper18/dsh-qmt-workbench) | 2 | 2026-12-07 | 2026-12-08 | QMT 量化策略工作台 —— 面向迅投 QMT /  DeepSeek Harness（DSH）插件。在 DSH 左侧栏一键纳管 QMT 策略目录：文件级可写白名单、GBK/GB18030/Big5 编码无损读写（gbk_read / gbk_edit / gbk_write）、QMT 加密策略文件拦截、Git 每回合自动存档与回滚、Shiki 语法高亮预览，内置迅投 API 知识库（行情 / 交易 / 枚举 / 完整示例）与 QMT 策略编写规范 V1.3。Windows / macOS，MIT 协议。 |
| 36 | [OriginInsturment/dsh-mod-studio](https://github.com/OriginInsturment/dsh-mod-studio) | 2 | 2026-12-08 | 2026-12-09 | Slay the Spire 2 Creation Studio for DeepSeek Harness: card and content libraries, game-style previews, and explicit code sync. |
| 37 | [pengtang1024/dsh-smart-provider](https://github.com/pengtang1024/dsh-smart-provider) | 2 | 2026-11-25 | 2026-12-08 | DSH 智能模型路由：在已配置的供应商路由间按序故障转移，提供多账号池、账号择优、三层健康自管理与离线成本统计。虚拟目录只暴露一个 smart 模型。 |
| 38 | [thomas-yanxin/FateBridge](https://github.com/thomas-yanxin/FateBridge) | 2 | 2026-02-05 | 2026-12-09 | 面向 Agent 应用的确定性术数、占星与心理测量计算引擎。 |
| 39 | [YHHS203/dsh-better-standard](https://github.com/YHHS203/dsh-better-standard) | 2 | 2026-12-05 | 2026-12-08 | 更好的标准模式：DSH 输入与显示界面交互优化、可开关的指令面板 |
| 40 | [0-OsealO-0/dsh-deck-studio](https://github.com/0-OsealO-0/dsh-deck-studio) | 1 | 2026-11-21 | 2026-12-09 | DSH deck studio：页面契约驱动的 PPT 流水线 —— page_plan.json 按 10 个原型 / 7 套主题生成 SVG 页，单文件编辑器改字回写，再导出原生文本框、带中文字体修复的可编辑 PPTX。 |
| 41 | [3n-after/dsh-plugin-option-wheel-sidebar](https://github.com/3n-after/dsh-plugin-option-wheel-sidebar) | 1 | 2026-12-08 | 2026-12-09 | dsh wheel option |
| 42 | [a123a593/dsh-sidankang-memory](https://github.com/a123a593/dsh-sidankang-memory) | 1 | 2026-12-06 | 2026-12-08 | DeepSeek Harness（DSH）长期记忆插件：七层记忆、可编辑记忆库、回收站。基于 meow-memory 0.33.6（MIT）。 |
| 43 | [a1417091141/dsh-mcp-anywhere](https://github.com/a1417091141/dsh-mcp-anywhere) | 1 | 2026-12-07 | 2026-12-08 | DeepSeek Harness plugin that exposes a Windows PC as an MCP server: files, shell, desktop control and DSH task delegation. |
| 44 | [AGE-1000/dsh-visualstudio-using](https://github.com/AGE-1000/dsh-visualstudio-using) | 1 | 2026-12-07 | 2026-12-08 | DeepSeekRuntime plugin that drives the Visual Studio debugger over EnvDTE COM: debug control, breakpoints, locals, stack, output, CPU/memory metrics, scripted auto-debug. |
| 45 | [Ainxin-1/dsh-local-models](https://github.com/Ainxin-1/dsh-local-models) | 1 | 2026-12-08 | 2026-12-09 | Run local GGUF models inside DeepSeek Harness — add, preview, start, and use them from the model picker. |
| 46 | [alkalik/dsh-api-autofix](https://github.com/alkalik/dsh-api-autofix) | 1 | 2026-12-07 | 2026-12-09 | DeepSeek Harness (DSH) 中转 API 兼容体检与报错自动修复插件：L1–L4 能力探测、接入前置纠错、运行时 400/422 无感降级与全链路热同步 |
| 47 | [ananke2077/dsh-office-desk](https://github.com/ananke2077/dsh-office-desk) | 1 | 2026-12-07 | 2026-12-08 | 右侧栏悬浮 Office 工具栏：缩放、查找、剪贴板、词典与 Word/PDF 工具，全部作用在已打开的预览上。 |
| 48 | [anthony1x6000/dsh-cu](https://github.com/anthony1x6000/dsh-cu) | 1 | 2026-10-13 | 2026-12-08 | Deepseek harness computer use skill for plasma 6 |
| 49 | [AronRolstonAlex/dsh-iamtheboss](https://github.com/AronRolstonAlex/dsh-iamtheboss) | 1 | 2026-12-08 | 2026-12-09 | 我就是老板 (Iamtheboss) — Codex DOT mode × AGY Orch mode four-tier orchestration &amp; dynamic multi-provider routing plugin for DeepSeek Harness |
| 50 | [Aside486/Fish-plugin](https://github.com/Aside486/Fish-plugin) | 1 | 2026-12-07 | 2026-12-08 | 让你的鱼可以在【鱼的世界】里开店，谈恋爱 |
| 51 | [cell-xy/dsh-milvus-cn-improve](https://github.com/cell-xy/dsh-milvus-cn-improve) | 1 | 2026-12-08 | 2026-12-09 | Milvus for DSH 中文本地化分支：修复会话绑定缺陷、支持国内向量模型（百炼/智谱/硅基流动/Ollama）、中文界面 + 对话内知识库引用 |
| 52 | [chinjason101-lang/zhiyin-time-to-think](https://github.com/chinjason101-lang/zhiyin-time-to-think) | 1 | 2026-12-08 | 2026-12-09 | 知音 · Time to Think — An audio-first AI assistant for understanding videos, podcasts, lectures, and conversations. Take back your time. |
| 53 | [ChongYuGit/dsh-glossary-toolbox](https://github.com/ChongYuGit/dsh-glossary-toolbox) | 1 | 2026-12-02 | 2026-12-08 | dsh 插件：在输入框左侧加一个「术语」按钮，打开后是一个可检索的术语面板。 |
| 54 | [dawnStamp/dsh-live-orchestrator](https://github.com/dawnStamp/dsh-live-orchestrator) | 1 | 2026-12-07 | 2026-12-08 | Orchestrate local DeepSeek Harness (DSH) Desktop as a live worker from Antigravity, Codex, or any MCP host. · 让 Antigravity、Codex 等外部编排端实时调度本机 DSH 桌面端干活 |
| 55 | [DDNdles/dsh-usage](https://github.com/DDNdles/dsh-usage) | 1 | 2026-12-08 | 2026-12-09 | Local-first DeepSeek Harness token usage, live upstream pricing, and TPS/TTFT analytics sidebar for DeepSeek Harness |
| 56 | [ddwcnm7891-collab/plugscan](https://github.com/ddwcnm7891-collab/plugscan) | 1 | 2026-12-08 | 2026-12-09 | Not an antivirus: give an ordinary user a clean / review / suspicious / critical verdict on whether an AI plugin, npm package or skill pack stays out of bounds. |
| 57 | [EquityQ/dsh-orchestrator](https://github.com/EquityQ/dsh-orchestrator) | 1 | 2026-12-07 | 2026-12-08 | Native multi-layer AI orchestration plugin for DeepSeek Harness (DSH) |
| 58 | [geluoruixilan444-jpg/dsh-skilldex](https://github.com/geluoruixilan444-jpg/dsh-skilldex) | 1 | 2026-12-07 | 2026-12-08 | DeepSeek Harness 的 Skill 图鉴：扫描本机所有 skill，诊断坏掉的和装重了的，在设置页里直接浏览、搜索、复制唤起口令。 |
| 59 | [gengwg/dsh-message-links](https://github.com/gengwg/dsh-message-links) | 1 | 2026-12-06 | 2026-12-08 | DeepSeek Harness plugin: clickable links in the messages you send, without unmasking secrets |
| 60 | [gengwg/dsh-session-nav](https://github.com/gengwg/dsh-session-nav) | 1 | 2026-12-06 | 2026-12-08 | DeepSeek Harness plugin: Alt+Up/Down for sessions, Alt+Shift+Up/Down for workspaces |
| 61 | [HeIIoAgain/dsh-csmar-api](https://github.com/HeIIoAgain/dsh-csmar-api) | 1 | 2026-12-07 | 2026-12-08 | DeepSeek Harness 插件与技能：用国泰安 CSMAR 官方 Python SDK 取数，20 万条自动分页、30 分钟缓存（CSMAR data client） |
| 62 | [hutiy001/dsh-skill-novel-scraper](https://github.com/hutiy001/dsh-skill-novel-scraper) | 1 | 2026-12-08 | 2026-12-09 | DSH 插件：小说抓取器技能。只给书名或目录页 URL 就能联网找源、比选站点、逐章抓取并剥离广告，合并为单个 UTF-8 TXT。 |
| 63 | [ignotuss/dsh-token-inspector](https://github.com/ignotuss/dsh-token-inspector) | 1 | 2026-12-06 | 2026-12-09 | Per-plugin token attribution for DeepSeek Harness (DSH) sessions |
| 64 | [jietouxiu5/dsh-linkage-guard](https://github.com/jietouxiu5/dsh-linkage-guard) | 1 | 2026-12-03 | 2026-12-09 | Runtime-enforced change impact checklist for DeepSeek Harness: after a file change, the agent must walk a configurable checklist and settle it with evidence before the turn can close. |
| 65 | [jin-shuo/joycode-proxy](https://github.com/jin-shuo/joycode-proxy) | 1 | 2026-10-16 | 2026-12-08 | OpenAI-compatible local proxy exposing JoyCode (JD Cloud JoyCoder) credits, plus a DSH model-provider plugin |
| 66 | [jin-shuo/qoder-proxy](https://github.com/jin-shuo/qoder-proxy) | 1 | 2026-10-16 | 2026-12-08 | OpenAI-compatible local proxy exposing Qoder CN credits as a /v1/chat/completions API, plus a DSH model-provider plugin |
| 67 | [jj55582498-ship-it/dsh-brickplus](https://github.com/jj55582498-ship-it/dsh-brickplus) | 1 | 2026-12-07 | 2026-12-08 | 砖加模式：1+1＜2 —— 选俩八竿子打不着的砖加亲嘴融合，强行把两套黑话拧成同一句话胡说八道。 |
| 68 | [jyz48prsbr-netizen/dsh-chatglm-link](https://github.com/jyz48prsbr-netizen/dsh-chatglm-link) | 1 | 2026-11-22 | 2026-12-08 | DSH plugin: embed Zhipu ChatGLM (AgentMore) web app in a sidebar panel |
| 69 | [jyz48prsbr-netizen/dsh-mimo-studio-link](https://github.com/jyz48prsbr-netizen/dsh-mimo-studio-link) | 1 | 2026-11-22 | 2026-12-08 | DSH plugin: embed Xiaomi MiMo Studio web app in a sidebar panel |
| 70 | [KarIMarx/dsh_injector](https://github.com/KarIMarx/dsh_injector) | 1 | 2026-12-08 | 2026-12-09 | 提示词注入插件，在每次对话发给模型之前，往 System Prompt 里插入你自己的文本，保存后下一轮立即生效。 |
| 71 | [kidd520wang-rgb/dsh-kanban](https://github.com/kidd520wang-rgb/dsh-kanban) | 1 | 2026-12-07 | 2026-12-08 | A Jira-like kanban board for DeepSeek Harness, where task status follows live session activity. |
| 72 | [lewisyoung0914/dsh-ops-workbench](https://github.com/lewisyoung0914/dsh-ops-workbench) | 1 | 2026-12-04 | 2026-12-08 | DSH 运维工作台 · Ops Workbench — SSH server ops panel for DeepSeek Harness: host metrics, systemd, Kubernetes, Docker, SFTP files, interactive terminal, QPS and error logs. |
| 73 | [libin199395-arch/dsh-plugin-solution](https://github.com/libin199395-arch/dsh-plugin-solution) | 1 | 2026-12-05 | 2026-12-08 | 方案工作台 |
| 74 | [lnice/agent-gui-team](https://github.com/lnice/agent-gui-team) | 1 | 2026-12-07 | 2026-12-08 | 把本机 16 个 AI 桌面客户端接成 DS Bot 的 ACP Agent：Trae / Qoder / WorkBuddy / MiniMax Code / 豆包 / Marvis 等，让 GUI 成为 Agent 团队的手。 |
| 75 | [LuuMoss/dsh-yache-pet](https://github.com/LuuMoss/dsh-yache-pet) | 1 | 2026-12-07 | 2026-12-08 | 雅澈本地语音桌宠插件（DSH 桌面端）：唤醒词 + 本地 SenseVoice 听 + Qwen3-TTS 克隆嘴，接当前 DSH 会话当大脑 |
| 76 | [masterwsws/dsh-memory-constraint](https://github.com/masterwsws/dsh-memory-constraint) | 1 | 2026-12-08 | 2026-12-09 | DSH sidebar panel: edit global &amp; per-workspace AGENTS.md, bind long-term memories to sessions and inject them per conversation. Windows / macOS / Linux. |
| 77 | [mermergi/TTS-Server-for-DSH](https://github.com/mermergi/TTS-Server-for-DSH) | 1 | 2026-11-29 | 2026-12-08 | 把 TTS Server 引擎插件导入 DSH 作为朗读合成后端（豆包 VoiceGenie / CosyVoice v3.5 Flash）· 适配 0.2.3-alpha.3 |
| 78 | [MrXiaoM/dsh-theme-darcula](https://github.com/MrXiaoM/dsh-theme-darcula) | 1 | 2026-12-07 | 2026-12-08 | 将 DSH 改成经典 JetBrains IDEA 主题风格 (Darcula) |
| 79 | [MuonStar/dsh-link](https://github.com/MuonStar/dsh-link) | 1 | 2026-12-06 | 2026-12-09 | 自建中继 + Web 远控：在外面用手机连自己电脑上的 DSH（个人自用，AI 编写） |
| 80 | [myu28599-source/dsh-evolve-ultimate](https://github.com/myu28599-source/dsh-evolve-ultimate) | 1 | 2026-11-27 | 2026-12-09 | 🧬 dsh-evolve-ultimate：DeepSeek Harness 的跨会话记忆 + 技能自沉淀 DSH 插件。0-token 检索、分级审批、审计回滚、45 分钟兜底调度，全部本地 SQLite，零遥测。MIT |
| 81 | [myu28599-source/prompt-whale](https://github.com/myu28599-source/prompt-whale) | 1 | 2026-11-06 | 2026-12-09 | 🐳 小鲸鱼提示词助手 prompt-whale：DeepSeek Harness 插件，一键把 DSH 输入框未发送的草稿润色成高质量提示词；Agnes 免费注册填一把 Key 即用；附插件市场推荐与真实出图 Benchmarks |
| 82 | [nalou1/dsh-token-slimmer](https://github.com/nalou1/dsh-token-slimmer) | 1 | 2026-12-08 | 2026-12-08 | Reversible, lossless tool-output slimmer for DeepSeek Harness (compress + dedupe + expand + stats). |
| 83 | [nirvana9797/dsh-service-panel](https://github.com/nirvana9797/dsh-service-panel) | 1 | 2026-12-03 | 2026-12-09 | DeepSeek Harness Web 服务控制面板：一键重启/关闭、更新检查、诊断、回滚与定时重启 \| Service control panel for the DeepSeek Harness Web UI: restart/stop, update checks, diagnostics, rollback and scheduled restarts |
| 84 | [niweixiaoshihaomei/dsh-session-butler](https://github.com/niweixiaoshihaomei/dsh-session-butler) | 1 | 2026-12-07 | 2026-12-08 | DeepSeek Harness plugin: per-session token &amp; cost accounting, plus a 15-day recoverable trash for deleted conversations. |
| 85 | [Nu11P0interExcepti0n/dsh-screenshot](https://github.com/Nu11P0interExcepti0n/dsh-screenshot) | 1 | 2026-12-08 | 2026-12-09 | DeepSeek Harness 截图插件：在输入框里直接截图、标注、打码并发送 · Screenshot &amp; annotate plugin for DeepSeek Harness (macOS) |
| 86 | [panjingyang7-cmd/jd-agent](https://github.com/panjingyang7-cmd/jd-agent) | 1 | 2026-12-08 | 2026-12-09 | Resume-grounded recruiter greetings for BOSS Zhipin. Chrome/Edge extension + DSH plugin. Bring your own LLM. |
| 87 | [panmaci4676/dsh-access-gate-hppro](https://github.com/panmaci4676/dsh-access-gate-hppro) | 1 | 2026-11-22 | 2026-12-08 | DSH 远程访问认证门禁 + HP PRO 内网穿透面板：设备ID/版本自由填、一键下载启停、开机自启、实时日志与解读。fork 自 dsh-access-gate 0.8.0。 |
| 88 | [Phoeky/dsh-cot-translation-custom](https://github.com/Phoeky/dsh-cot-translation-custom) | 1 | 2026-12-08 | 2026-12-09 | DeepSeek Harness plugin: translate expanded reasoning using any configured LLM provider/model, plus Bing and Google fallback. |
| 89 | [Prime-Y01/coord-bus](https://github.com/Prime-Y01/coord-bus) | 1 | 2026-12-07 | 2026-12-09 | DSH 多会话协调插件：会话之间派任务、留回执、交接角色，旧会话可降级为顾问。 |
| 90 | [qhzy1999/dsh-session-batch-delete](https://github.com/qhzy1999/dsh-session-batch-delete) | 1 | 2026-12-07 | 2026-12-08 | 批量删除 DeepSeek Harness 侧边栏会话，带确认弹窗与 5 秒恢复窗口 \| Batch delete sessions in the DeepSeek Harness sidebar with a confirm dialog and 5-second restore window. |
| 91 | [qinvnb/dsh-cursor-integration](https://github.com/qinvnb/dsh-cursor-integration) | 1 | 2026-11-13 | 2026-12-08 | Use Cursor SDK models in DeepSeek Harness with multi-account routing, native session reuse, and a usage status bar. |
| 92 | [raj601822-debug/dsh-consult-advisor](https://github.com/raj601822-debug/dsh-consult-advisor) | 1 | 2026-12-07 | 2026-12-08 | DeepSeek Harness advisor plugin: independent second-model review with a one-switch UI, /advisor command, full-conversation forwarding, redaction, and route contract enforcement. |
| 93 | [Seramys/dshq](https://github.com/Seramys/dshq) | 1 | 2026-12-07 | 2026-12-08 | 为 DeepSeek Harness (DSH) 插件打造的质量门禁与认证平台：真实卸载、effect 泄漏、生命周期、HMR、跨版本矩阵、质量分、徽章、CI 门禁与 registry。能启动 ≠ 能卸载。\| Quality gates &amp; certification for DeepSeek Harness (DSH) plugins: real unload, effect leaks, lifecycle, HMR, cross-version matrix, score, badge, CI gate and registry. It boots ≠ it unloads cleanly. |
| 94 | [SuShuheng/dsh-windows-acl-logon-dacl-fix](https://github.com/SuShuheng/dsh-windows-acl-logon-dacl-fix) | 1 | 2026-10-22 | 2026-12-08 | Reversible compatibility fix for a Windows workspace-write sandbox startup issue in DeepSeek Harness Desktop 0.2.1-rc.2. |
| 95 | [sysusicily/dsh-skill-mcp-hub](https://github.com/sysusicily/dsh-skill-mcp-hub) | 1 | 2026-12-06 | 2026-12-09 | deepseek-harness的mcp和skill管理 |
| 96 | [tachi-sheri/dsh-claude-preset-memory](https://github.com/tachi-sheri/dsh-claude-preset-memory) | 1 | 2026-12-08 | 2026-12-09 | Claude Code preset + auto memory for DeepSeek Harness: a MEMORY.md index auto-injected at session start, topic files read on demand, and a review pass — bundled with the Claude Code agent preset (vendored from dsh-claude-preset v1.0.3). |
| 97 | [TonyStartCoding/Notefold](https://github.com/TonyStartCoding/Notefold) | 1 | 2026-12-03 | 2026-12-08 | Notefold 1.0 — a local notes plugin for DeepSeek Harness, with folders, tags, rich text and conversation capture. |
| 98 | [web-Josson/dsh-heihua-awakening](https://github.com/web-Josson/dsh-heihua-awakening) | 1 | 2026-12-07 | 2026-12-08 | DSH 会话界面「黑化觉醒」皮肤：暖黑咖啡底色 + 静态恶魔鲸鱼底图 + 磨砂隔离，零依赖，开关式启用，关闭即还原。 |
| 99 | [web-Josson/dsh-overdrive-boot](https://github.com/web-Josson/dsh-overdrive-boot) | 1 | 2026-12-07 | 2026-12-08 | DSH 开机动画「破甲 · 黑化 · 觉醒」：15 秒全屏启动序列 + 程序化 WebAudio 音效 + 女声旁白，桌面端与 dsh web 通用，可 SKIP。 |
| 100 | [whick315/mode-advisor](https://github.com/whick315/mode-advisor) | 1 | 2026-12-08 | 2026-12-09 | 发送前先算一卦：这活儿到底该用标准、PTC、极简还是创造模式？侧栏一面板，输入框一行提示，纯本地判断不联网。 |
| 101 | [windf1y/dsh-img-pin](https://github.com/windf1y/dsh-img-pin) | 1 | 2026-12-07 | 2026-12-08 | DeepSeek Harness图片区域标注插件：发送前框选区域并添加备注，发送时静默注入紧凑坐标文本 |
| 102 | [WmjXiaoJun/dsh-vox](https://github.com/WmjXiaoJun/dsh-vox) | 1 | 2026-12-04 | 2026-12-08 | Voice terminal plugin for DeepSeek Harness: turn an ESP32 voice chip into DSH's ears and mouth (push-to-talk, wake words, on-device menu, image push). |
| 103 | [wswfm638/dsh-deep-research](https://github.com/wswfm638/dsh-deep-research) | 1 | 2026-12-07 | 2026-12-08 | DeepSeek Harness plugin: multi-engine deep search, clean page extraction, site sitemap/feed discovery and bounded crawling, plus academic, Hacker News, npm and Stack Overflow indexes. |
| 104 | [wswfm638/dsh-delete](https://github.com/wswfm638/dsh-delete) | 1 | 2026-12-07 | 2026-12-08 | DeepSeek Harness plugin: permanently delete sessions and their stored logs, from the sidebar or through a delete_session tool. |
| 105 | [xhb1030/dsh-polisher-retouch](https://github.com/xhb1030/dsh-polisher-retouch) | 1 | 2026-12-08 | 2026-12-09 | DeepSeek Harness 插件：输入框一键把草稿整理成结构化提示词模板，纯本地、零 token / One-click local prompt restructuring plugin for DeepSeek Harness, zero token cost |
| 106 | [xiu2331/dsh-vocaloid-weekly](https://github.com/xiu2331/dsh-vocaloid-weekly) | 1 | 2026-12-07 | 2026-12-08 | 中V周刊：在 DeepSeek Harness 中查看周刊虚拟歌手中文曲排行榜（非洲のGUMI酱），每周日更新。Vocaloid Weekly Chart plugin for DSH. |
| 107 | [xiyoungplus/dsh-auris-oculi](https://github.com/xiyoungplus/dsh-auris-oculi) | 1 | 2026-11-27 | 2026-12-09 | Local audio/video/image analysis for DSH: transcription with per-sentence anchors, prosody metrics, speaker labeling, image recognition. On-device inference. |
| 108 | [xzh123456-cmd/dsh-hina-plugins](https://github.com/xzh123456-cmd/dsh-hina-plugins) | 1 | 2026-12-07 | 2026-12-08 | 空崎日奈主题与桌宠插件 · Hina theme &amp; desk pet for DeepSeek Harness |
| 109 | [yekai1024/dsh-market-index-cache](https://github.com/yekai1024/dsh-market-index-cache) | 1 | 2026-12-07 | 2026-12-08 | DSH Plugin, cache the plugin-market index on disk so Discover opens without downloading it again |
| 110 | [yekai1024/dsh-plugin-tabs](https://github.com/yekai1024/dsh-plugin-tabs) | 1 | 2026-12-08 | 2026-12-09 | Custom plugin groups as tabs for the DeepSeek Harness plugin manager. |
| 111 | [yhjes2019/dsh-pulsewright](https://github.com/yhjes2019/dsh-pulsewright) | 1 | 2026-12-07 | 2026-12-08 | Pulsewright for DeepSeek Harness - read-only writing-pulse panel for your Obsidian vault: 11 tabs of stats, heatmaps, strata, moon calendar, year portrait and review. Zero deps, never writes your notes. |
| 112 | [yloong0116-png/dsh-constellation-picker](https://github.com/yloong0116-png/dsh-constellation-picker) | 1 | 2026-11-22 | 2026-12-09 | A model picker for DeepSeek Harness: a multi-vendor capability matrix. One card per model even when a gateway serves it over several channels, with reasoning depth and billing rates in the bubble. |
| 113 | [YuLaiZ/dsh-quip](https://github.com/YuLaiZ/dsh-quip) | 1 | 2026-11-24 | 2026-12-09 | 正经写代码太枯燥？给 DeepSeek Harness 请条大肥鱼当「后台嘴替」，多风格可定制、绝不偷吃主上下文。\| Invite Whale-chan to your DeepSeek Harness replies as a backstage inner voice—multiple personas, zero main-context nibbling. |
| 114 | [Yves11923331/dsh-go-march7th](https://github.com/Yves11923331/dsh-go-march7th) | 1 | 2026-12-02 | 2026-12-08 | （已在 dsh-go 实测）三月七小助手在 Android Linux 容器里跑《崩坏：星穹铁道》云游戏日常的启动编排 |
| 115 | [yxl826/dsh-tokenrs](https://github.com/yxl826/dsh-tokenrs) | 1 | 2026-12-07 | 2026-12-08 | DSH 插件：tokenrs 用量统计 + 每日 1 亿 tokens 自动领取 + 模型提供商 + QQ 内查询 |
| 116 | [YZz-S/dsh-exit-guard](https://github.com/YZz-S/dsh-exit-guard) | 1 | 2026-12-08 | 2026-12-09 | DeepSeek Harness (dsh) 退出/重启插件：侧栏退出按钮先检查对话、子智能体、后台任务与团队任务是否在跑，空闲才优雅关停；忙时逐项列出，可选强制退出或重启。 |
| 117 | [YZz-S/dsh-perf-monitor](https://github.com/YZz-S/dsh-perf-monitor) | 1 | 2026-12-08 | 2026-12-09 | 实时显示 DeepSeek Harness 宿主进程的 CPU / 内存 / JS 堆 / 事件循环延迟：输入框下方读数行 + 可展开明细与迷你曲线。 |
| 118 | [ZERO4OREZ/dsh-CtrlF-CmdF](https://github.com/ZERO4OREZ/dsh-CtrlF-CmdF) | 1 | 2026-12-07 | 2026-12-09 | Minimal ⌘F find-in-conversation plugin for DeepSeek Harness (DSH): whole-session search, history jump, recent queries. MIT licensed. |
| 119 | [ZhiOffical/dsh-context-roller](https://github.com/ZhiOffical/dsh-context-roller) | 1 | 2026-12-07 | 2026-12-08 | A DSH plugin for infinite context rolling. |
| 120 | [zhoulei783/deepseek-plugin](https://github.com/zhoulei783/deepseek-plugin) | 1 | 2026-12-07 | 2026-12-08 | AI 修改代码时，每轮改动点击卡片可以查看修改的文件、文件目录，以及显示完整代码（红绿标注增删）。DSH 右侧栏插件。 |
| 121 | [Zmang-Tech/dsh-gitlab-flow](https://github.com/Zmang-Tech/dsh-gitlab-flow) | 1 | 2026-12-03 | 2026-12-09 | DeepSeek Harness bundle: a GitLab sidebar board and a full delivery workflow — local sandbox smoke test → commit/push → merge request → CI functional/full tests → build artifact → automatic merge — plus the model-facing \`gitlab_flow\` tool. |
| 122 | [Zmang-Tech/dsh-pdu-controller](https://github.com/Zmang-Tech/dsh-pdu-controller) | 1 | 2026-12-03 | 2026-12-09 | PDU smart power plugin for DeepSeek Harness (DSH): sign in to a Terpress/DPDU unit, read live voltage, current and power, and switch each outlet on, off or reboot from the sidebar or the pdu_power tool. · PDU 智能电源面板与控制工具 |
| 123 | [Zmang-Tech/dsh-ssh-server](https://github.com/Zmang-Tech/dsh-ssh-server) | 1 | 2026-12-08 | 2026-12-09 | SSH remote host manager plugin for DeepSeek Harness (DSH): saved hosts, a sidebar file browser, editor and terminal, and an ssh_server tool the agent uses to operate remote files in chat. · SSH 远程主机管理与文件编辑 |
| 124 | [Zmang-Tech/dsh-video-analyzer](https://github.com/Zmang-Tech/dsh-video-analyzer) | 1 | 2026-12-07 | 2026-12-09 | Video analysis workspace plugin for DeepSeek Harness (DSH): import a file or URL, normalize to a frame-preserving H.264 proxy, step through frames and ask the AI about a frame or a range. · 视频逐帧分析与 AI 提问 |
| 125 | [0xnolanyu/anycubic-mcp](https://github.com/0xnolanyu/anycubic-mcp) | 0 | 2026-11-12 | 2026-12-08 | MCP server for Anycubic cloud printers — signed cloud API, upload &amp; start, Agora camera pull, vision bed-check, local print queue (Kobra X tested) |
| 126 | [18477514055/dsh-opencode-pool](https://github.com/18477514055/dsh-opencode-pool) | 0 | 2026-12-08 | 2026-12-09 | Aggregate multiple opencode Go accounts into one DSH provider: ordered failover (not a pool), quota probing, usage panel, per-conversation pinning. 把多个 opencode 账号聚合成一个 DSH provider：严格有序切换、额度探测、用量面板、按对话钉号 |
| 127 | [1lch2/dsh-chinese-numerical-unit](https://github.com/1lch2/dsh-chinese-numerical-unit) | 0 | 2026-12-07 | 2026-12-08 | 让DeepSeek Harness显示中文万分位形式的token用量 |
| 128 | [5alex52/dsh-quartz](https://github.com/5alex52/dsh-quartz) | 0 | 2026-12-07 | 2026-12-08 | Liquid Glass for the DeepSeek Harness desktop window: translucent panes over the window's native vibrancy, lit edges and a frozen-grain finish. |
| 129 | [7icence1Z/dsh-context-classification](https://github.com/7icence1Z/dsh-context-classification) | 0 | 2026-12-08 | 2026-12-09 | Typed context lanes for DeepSeek Harness: oversized tool output becomes an index card, the verbatim original stays on disk and comes back on demand through context_recall. |
| 130 | [939733580/dsh-skill-library](https://github.com/939733580/dsh-skill-library) | 0 | 2026-12-08 | 2026-12-09 | 技能库管理台：分组搜索、编辑内容、开关调用权限、文件/ZIP/Git 导入、删除进回收站可恢复，输入框 @ 直接唤起技能。 |
| 131 | [Aimang2002/dsh-bridge](https://github.com/Aimang2002/dsh-bridge) | 0 | 2026-12-07 | 2026-12-08 | Bridge plugin: let another agent (Claude Code, Codex, any MCP client) drive a visible DeepSeek Harness conversation |
| 132 | [AivoraLab/aivora-harness](https://github.com/AivoraLab/aivora-harness) | 0 | 2026-11-16 | 2026-12-09 | Decision engine for DeepSeek Harness: typed Jev service (aivoraJev) + cerebellum virtual model on llm/stream. Pure JS, no dependencies, shadow-first enforcement. |
| 133 | [akopichin/dsh-afm](https://github.com/akopichin/dsh-afm) | 0 | 2026-12-08 | 2026-12-09 | Deepseek Harness Plugin to make reliable processes and use ready one from library. |
| 134 | [Alaraby527/dsh-plan-board](https://github.com/Alaraby527/dsh-plan-board) | 0 | 2026-12-08 | 2026-12-09 | Plan board for DeepSeek Harness: stages as a vertical flow graph, live tasks pinned under the current stage, user edits flow back to the agent. |
| 135 | [alexbigdic/dsh-memo-kit](https://github.com/alexbigdic/dsh-memo-kit) | 0 | 2026-12-08 | 2026-12-09 | Memo list and due-reminder popups for DeepSeek Harness: chat-captured memos, a sidebar manager, and popups when a reminder is due. |
| 136 | [Alvin070911/dsh-voice-studio](https://github.com/Alvin070911/dsh-voice-studio) | 0 | 2026-12-06 | 2026-12-09 | A multi-provider voice toolkit for DeepSeek Harness: local TTS, voice conversion, covers, remote HTTP voice services, background jobs and a small UI. |
| 137 | [AMap-Web/gaode-dsh-experts](https://github.com/AMap-Web/gaode-dsh-experts) | 0 | 2026-12-07 | 2026-12-08 | 高德地图官方综合服务 · DeepSeek Harness 专家套件 |
| 138 | [andykwokatgithub/dsh-drawio-mcp](https://github.com/andykwokatgithub/dsh-drawio-mcp) | 0 | 2026-12-08 | 2026-12-09 | draw.io diagrams for DSH: the official @drawio/mcp tool server, with conversation cards, a turn-tail panel and a sidebar .drawio preview |
| 139 | [Archmonger/dsh-video-input](https://github.com/Archmonger/dsh-video-input) | 0 | 2026-12-05 | 2026-12-08 | DeepSeek Harness plugin: watch_video tool — native video input and/or video to frame conversion + local audio transcription. Install: dsh plugin --profile web add dsh-video-input |
| 140 | [ArstraOBY/dsh-claude-preset-turbo](https://github.com/ArstraOBY/dsh-claude-preset-turbo) | 0 | 2026-12-07 | 2026-12-08 | dsh-claude-preset 的增强叠加层：逐句开关倾向拒答的句子，追加路由段与补齐技能，并提供 Claude Turbo 设置页 |
| 141 | [Artenx/dsh-queue-pro](https://github.com/Artenx/dsh-queue-pro) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness plugin: start a queued message as a background subagent lane, on the current branch when safe or on its own branch when it would conflict |
| 142 | [ARustamA/dsh-basalt-media](https://github.com/ARustamA/dsh-basalt-media) | 0 | 2026-12-07 | 2026-12-08 | DSH plugin: ask a local OpenAI-compatible vision server (Basalt) about a video or image file |
| 143 | [awhg23/dsh-download-meter](https://github.com/awhg23/dsh-download-meter) | 0 | 2026-12-08 | 2026-12-09 | Claude-style download progress bar for the DeepSeek Harness chat flow — real byte progress above the thinking row. |
| 144 | [ba1ying2/dsh-billing-center](https://github.com/ba1ying2/dsh-billing-center) | 0 | 2026-12-08 | 2026-12-09 | DSH billing center: balance, per-conversation spend, one-step top-up (official QR) and a peak-hour switch — title-bar pill, status bar and a detail panel. |
| 145 | [bdmyd6/dsh-received-ack](https://github.com/bdmyd6/dsh-received-ack) | 0 | 2026-12-07 | 2026-12-08 | 让DSH轻松收到你的反馈 |
| 146 | [bearjew77-design/dsh-plugin-paste-path](https://github.com/bearjew77-design/dsh-plugin-paste-path) | 0 | 2026-12-08 | 2026-12-09 | Paste a local file into the DSH composer to insert its absolute path instead of uploading it as an attachment. |
| 147 | [believe3071/dsh-go-quick-switches](https://github.com/believe3071/dsh-go-quick-switches) | 0 | 2026-12-08 | 2026-12-09 | DSH Go 原生插件：一个面板快速开关所有插件，与「设置 → 插件」双向同步 |
| 148 | [BellIvan/calliope-ink-skin](https://github.com/BellIvan/calliope-ink-skin) | 0 | 2026-12-07 | 2026-12-08 | 纸墨 · 旧书店：给 DeepSeek Harness 的明暗双档纸墨皮肤（配色 + 纸纹 + 雨/浮尘 + 宋体 + 彩蛋） |
| 149 | [biedongbin/dsh-cli-panel](https://github.com/biedongbin/dsh-cli-panel) | 0 | 2026-12-07 | 2026-12-08 | Claude Code–style terminal panel for DeepSeek Harness |
| 150 | [bigu23/turn-chime-mac](https://github.com/bigu23/turn-chime-mac) | 0 | 2026-12-08 | 2026-12-09 | 完成任务提示音：DeepSeek Harness 每轮对话结束时在 Mac 上播放提示音，音效/音量/间隔均可在插件设置里修改。 |
| 151 | [BiliBiliACEGE/dsh-onebox](https://github.com/BiliBiliACEGE/dsh-onebox) | 0 | 2026-12-08 | 2026-12-09 | One DeepSeek Harness plugin, five enhancements, one switch each: workspace directory switcher, open-with &amp; send-to, session recycle bin, task cost estimate, and MCP server manager. |
| 152 | [bingzzz-cugb/dsh-usage](https://github.com/bingzzz-cugb/dsh-usage) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness (DSH) 侧边栏独立用量与多平台额度卡片插件（DeepSeek 余额、GPT / Kimi / Antigravity 额度与今日/本月 Token 统计） |
| 153 | [BlagonravovSL/dsh-plugin-quick-launch](https://github.com/BlagonravovSL/dsh-plugin-quick-launch) | 0 | 2026-12-07 | 2026-12-08 | Quick launch buttons for the DeepSeek Harness sidebar, with an in-page editor, platform presets and ru/en/zh. |
| 154 | [BLDT-36/dsh-local-llm](https://github.com/BLDT-36/dsh-local-llm) | 0 | 2026-12-07 | 2026-12-08 | 把本机 ollama 接成 DeepSeek Harness 的四个工具：看图、出代码草稿、压缩长文本，零 API 花费。 |
| 155 | [bloolab/dsh-blootrue](https://github.com/bloolab/dsh-blootrue) | 0 | 2026-12-07 | 2026-12-08 | BlooTrue plugin for DeepSeek Harness: add your real Google and other platform reviews to any website |
| 156 | [brighticy-williams/dsh-persona-circle](https://github.com/brighticy-williams/dsh-persona-circle) | 0 | 2026-12-07 | 2026-12-09 | Persona circle for DeepSeek Harness: every session gets a card with persona and capabilities, chats or delegates work to peers, keeps impressions, spawns clones, and ships a web panel. 人设圈：让 DSH 的对话框互相认识、闲聊、派活。 |
| 157 | [BunnyLutts/dsh-literature-workbench](https://github.com/BunnyLutts/dsh-literature-workbench) | 0 | 2026-12-08 | 2026-12-09 | Obsidian-backed literature workbench for DeepSeek Harness (DSH) |
| 158 | [can2049/dsh-finish-notice](https://github.com/can2049/dsh-finish-notice) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness plugin: system notifications when a task finishes or needs your input. |
| 159 | [cc4846/dsh-gerrit-review](https://github.com/cc4846/dsh-gerrit-review) | 0 | 2026-12-07 | 2026-12-09 | 在会话侧栏集中跟踪 Gerrit 变更：检查状态、评审意见与代码差异，勾选要改的意见交给智能体，改完直接标记已解决。Track Gerrit changes in the session sidebar: checks, comments, diff, hand-off, resolve. |
| 160 | [ccr-wer/dsh-xmarket](https://github.com/ccr-wer/dsh-xmarket) | 0 | 2026-12-07 | 2026-12-08 | 将官方 Agent 内置插件市场直接导入 DSH 使用 |
| 161 | [CHEM-Dylan/agent-chemdraw](https://github.com/CHEM-Dylan/agent-chemdraw) | 0 | 2026-12-08 | 2026-12-09 | DSH 化学画板插件：在对话侧集成 Ketcher，支持 SMILES/图片上传、模型打开画板绘制并回读结构、RDKit 3D 分子生成、大分子绘制模式与中英文界面切换。基于 Ketcher（Apache 3.21.0）与 RDKit（BSD-3-Clause），保留第三方版权与修改声明。 |
| 162 | [chengyuchen1037/dsh-to-hyperV](https://github.com/chengyuchen1037/dsh-to-hyperV) | 0 | 2026-12-06 | 2026-12-08 | Isolated Hyper-V Gen2 Linux sandbox, per-session capability gateway, and egress audit workbench for DeepSeek Harness (dsh) \| 面向 DeepSeek Harness 的 Windows Hyper-V 隔离沙箱、智能能力网关与出网拦截审计插件 |
| 163 | [chishan-ai/openpals](https://github.com/chishan-ai/openpals) | 0 | 2026-12-07 | 2026-12-08 | Multiplayer E2EE multi-agent collaboration rooms for DeepSeek Harness — zero servers, local-first sovereignty (MIT) |
| 164 | [chixiaoming-123/dsh-plugin-finder](https://github.com/chixiaoming-123/dsh-plugin-finder) | 0 | 2026-12-07 | 2026-12-09 | DSH 插件查找器，dsh-plugin-finder, DeepSeek Harness,查找插件的插件，支持多索引检索、时间、评分、多方式匹配排序、双语搜索 |
| 165 | [chnanxu/dsh-theme-ink-light](https://github.com/chnanxu/dsh-theme-ink-light) | 0 | 2026-12-07 | 2026-12-09 | 四时 Siji：DeepSeek Harness Web 四季主题，提供自动换季、明暗配色、WebGPU 天气与磨砂玻璃输入框。 |
| 166 | [cjh235142-svg/dsh-trigger](https://github.com/cjh235142-svg/dsh-trigger) | 0 | 2026-12-07 | 2026-12-08 | Task-style trigger engine plugin for DeepSeek Harness (DSH) |
| 167 | [ClosedWHU/dsh-luotopia](https://github.com/ClosedWHU/dsh-luotopia) | 0 | 2026-12-07 | 2026-12-08 | Read-only Luotopia campus tools for DeepSeek Harness |
| 168 | [CN751/dsh-dafeiyu-pet](https://github.com/CN751/dsh-dafeiyu-pet) | 0 | 2026-12-08 | 2026-12-09 | Control a DaFeiYu Live2D desktop pet from DeepSeek Harness (bring your own runtime; no assets bundled). |
| 169 | [CN751/dsh-dafeiyu-voice](https://github.com/CN751/dsh-dafeiyu-voice) | 0 | 2026-12-08 | 2026-12-09 | Speak through a local Japanese TTS service from DeepSeek Harness (code only, no assets). |
| 170 | [codogi/dsh-vault](https://github.com/codogi/dsh-vault) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness (DSH) 配置与魔改备份：profile 快照、插件清单、一键恢复脚本，以及顶栏会话指标插件 dsh-session-hud |
| 171 | [constx1337/dsh-chat](https://github.com/constx1337/dsh-chat) | 0 | 2026-12-08 | 2026-12-08 | Local authenticated cross-session messaging plugin for DSH |
| 172 | [crychic-Mortis/dsh-session-delete](https://github.com/crychic-Mortis/dsh-session-delete) | 0 | 2026-12-08 | 2026-12-09 | DSH 插件：在侧栏会话行的「...」菜单中加入「删除对话」，永久删除会话日志、投影缓存与该对话写入的记忆条目。 |
| 173 | [CuillaUI/dsh-workspace-change](https://github.com/CuillaUI/dsh-workspace-change) | 0 | 2026-12-07 | 2026-12-09 | DSH workspace plugin: activity-based auto-sorting, per-workspace session defaults, right-click menu shortcut |
| 174 | [cutyshark/dsh-plugin-explorer](https://github.com/cutyshark/dsh-plugin-explorer) | 0 | 2026-12-02 | 2026-12-08 | to support dsh plugin search and showing preview of plugins. |
| 175 | [deepestevan/dsh-subagent-rescue](https://github.com/deepestevan/dsh-subagent-rescue) | 0 | 2026-12-07 | 2026-12-08 | Rescue a stopped DSH subagent on another provider/model, and switch a subagent session's model from its composer. |
| 176 | [DevTarlow/dsh-folder-organizer](https://github.com/DevTarlow/dsh-folder-organizer) | 0 | 2026-12-08 | 2026-12-08 | A DeepSeek Harness plugin for organizing Workspaces and Sessions into nested, display-only folders. |
| 177 | [DHX1123/dsh-knowledge-base](https://github.com/DHX1123/dsh-knowledge-base) | 0 | 2026-12-08 | 2026-12-09 | 知识库：侧边栏入口打开可拖动的知识库窗口，多级分类整理笔记、中文友好的模糊搜索定位、知识图谱关联，并直接调用 DSH 的 AI 对话辅助写入与问答。 A draggable knowledge-base window for dsh: multi-level categories, CJK-friendly fuzzy search with hit locations, a note graph, and AI-assisted writing and Q&amp;A. |
| 178 | [dianxuxiaozi/dsh-advisor](https://github.com/dianxuxiaozi/dsh-advisor) | 0 | 2026-12-06 | 2026-12-08 | One session, two models: a stronger advisor model reviews the work of a cheaper main model, for DeepSeek Harness (dsh) |
| 179 | [dkjsiogu-lab/dsh-file-path](https://github.com/dkjsiogu-lab/dsh-file-path) | 0 | 2026-08-15 | 2026-12-08 | DeepSeek Harness plugin: drag unsupported files into the composer as workspace path references |
| 180 | [dkjsiogu-lab/dsh-path-browser](https://github.com/dkjsiogu-lab/dsh-path-browser) | 0 | 2026-08-15 | 2026-12-08 | DeepSeek Harness plugin: browse host files/folders in the Web composer and insert absolute paths |
| 181 | [DragonEatChips/dsh-proto-annotator](https://github.com/DragonEatChips/dsh-proto-annotator) | 0 | 2026-12-07 | 2026-12-08 | 在 HTML 原型上点组件/框选区域写修改意见，生成带源码行的修改单，交给 agent 直接改原型 |
| 182 | [DSH43/dsh-session-kit](https://github.com/DSH43/dsh-session-kit) | 0 | 2026-12-07 | 2026-12-08 | 会话工具包：删除会话、活会话释放（sessionRelease / sessionPurge）、跑完系统通知；dsh Web 插件 |
| 183 | [Dvva/dsh-stash](https://github.com/Dvva/dsh-stash) | 0 | 2026-12-07 | 2026-12-08 | 积压篮：输入框旁一键压住零散文本，按会话分别积攒，之后合并发送 |
| 184 | [einherjar9527/dsh-summon](https://github.com/einherjar9527/dsh-summon) | 0 | 2026-12-07 | 2026-12-08 | Summon：按一下热键，在任意应用上方唤出 DeepSeek Harness 助手（截图、联网、读写文件，一键带进 DSH 会话） |
| 185 | [elexstra/opencode-go-quota-pool](https://github.com/elexstra/opencode-go-quota-pool) | 0 | 2026-11-17 | 2026-12-08 | OpenCode Go dual-subscription round-robin pool + usage bars for DeepSeek Harness |
| 186 | [endearqb/AutoWaterSimu-lite](https://github.com/endearqb/AutoWaterSimu-lite) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness 水处理建模插件，内置可编辑的 UDM 开环 BSM1 示例和 NumPy/SciPy CPU 求解器。 |
| 187 | [Enoseboy/dsh-float-balance](https://github.com/Enoseboy/dsh-float-balance) | 0 | 2026-12-07 | 2026-12-08 | Windows desktop widget showing the DeepSeek account balance, the off-peak schedule and the spend of the last turn. A DSH (DeepSeek Harness) plugin. |
| 188 | [eouna/dsh-rainbow-typewriter](https://github.com/eouna/dsh-rainbow-typewriter) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness（DSH）的客户端插件 bundle：把 AI 的回复变成逐字出现的打字机效果，并在每个新字符出现的位置喷出五颜六色的粒子。可选与桌面宠物 \[\`dsh-pet\`\] 联动，把文字从宠物所在位置「传送」到正在输出的字上。 |
| 189 | [Ethan-nnn/dsh-computer-use](https://github.com/Ethan-nnn/dsh-computer-use) | 0 | 2026-12-08 | 2026-12-09 | Computer use plugin for DeepSeek Harness: structure-first browser driving over a Playwright provider |
| 190 | [Ethan-nnn/dsh-diagram](https://github.com/Ethan-nnn/dsh-diagram) | 0 | 2026-12-08 | 2026-12-09 | Turn DeepSeek Harness articles into editable Excalidraw canvases — live diagrams, not disposable Mermaid output. |
| 191 | [Ethereal-Space-one/agent-progress-wiki](https://github.com/Ethereal-Space-one/agent-progress-wiki) | 0 | 2026-12-04 | 2026-12-08 | 整理已有项目资料，并规范 Agent 文档产出，支持 Codex、Claude Code 和 DeepSeek Harness。 |
| 192 | [Evanescia111/dsh-voicestudio-connect](https://github.com/Evanescia111/dsh-voicestudio-connect) | 0 | 2026-12-07 | 2026-12-08 | Connect the VoiceStudio desktop app to DeepSeek Harness over MCP, so the agent can synthesize speech, clone voices and transcribe audio locally. |
| 193 | [EZForever/dsh-idasql-mode](https://github.com/EZForever/dsh-idasql-mode) | 0 | 2026-12-08 | 2026-12-09 | IDASQL mode for DeepSeek Harness |
| 194 | [fanbubiying/dsh-antigravity-compat](https://github.com/fanbubiying/dsh-antigravity-compat) | 0 | 2026-12-08 | 2026-12-09 | DSH agent preset for reverse-proxied Antigravity CLI upstreams — corrects the upstream harness tool names, working directory, file:// links and slash commands. |
| 195 | [fanbubiying/dsh-llm-instructions-shim](https://github.com/fanbubiying/dsh-llm-instructions-shim) | 0 | 2026-12-08 | 2026-12-09 | DSH plugin that fills a neutral instructions field into Responses API requests that omit it, so an OpenAI-compatible gateway stops injecting its own system prompt. |
| 196 | [fengchujiang/dsh-obsidian-quickread](https://github.com/fengchujiang/dsh-obsidian-quickread) | 0 | 2026-12-07 | 2026-12-08 | DSH plugin: one-page Obsidian knowledge workbench - links from six platforms become AI-structured notes, multiple sources become knowledge topics with mind maps. |
| 197 | [fengmingdian-2/dsh-reply-overlay](https://github.com/fengmingdian-2/dsh-reply-overlay) | 0 | 2026-12-07 | 2026-12-08 | Windows-only DSH reply sticky note: show the latest reply without stealing focus, with history. |
| 198 | [fengmingdian-2/dsh-screen-answer](https://github.com/fengmingdian-2/dsh-screen-answer) | 0 | 2026-12-07 | 2026-12-08 | Windows-only DSH screenshot control: capture a window into a DSH session without switching focus. |
| 199 | [FISHPOND777/fish-pond](https://github.com/FISHPOND777/fish-pond) | 0 | 2026-12-05 | 2026-12-08 | Fish Pond — a DeepSeek Harness plugin that turns DSH chat windows into a team: task board, identity cards, meetings, command panel. Plain files only, no external network. |
| 200 | [flygosky/dsh-global-memorise](https://github.com/flygosky/dsh-global-memorise) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness plugin: a sidebar panel with three independent trigger rules (keyword, task request, person name) whose action is injected into the matching turn only. |
| 201 | [FOCUSSS8/dsh-usage-balance](https://github.com/FOCUSSS8/dsh-usage-balance) | 0 | 2026-12-07 | 2026-12-08 | Token usage and account balance chip for the DeepSeek Harness Web conversation header |
| 202 | [for-for-debug/dsh-computer-use-ohos](https://github.com/for-for-debug/dsh-computer-use-ohos) | 0 | 2026-12-08 | 2026-12-09 | HarmonyOS PC computer-use plugin for DeepSeek Harness: 21 tools, accessibility tree, input injection, screenshots, window/display/device management, Want-based semantic tasks. 21 tools + capability matrix + in-UI operation glow. |
| 203 | [Forence1999/dsh-gam](https://github.com/Forence1999/dsh-gam) | 0 | 2026-12-07 | 2026-12-08 | Gam（鲸会）：DSH 原生的项目协作插件。一个项目就是一个群，人、Agent、Skill / 插件与 Connector 都是成员。项目规划中。 |
| 204 | [FrankZhangIronly/xsh-bridge-mcp](https://github.com/FrankZhangIronly/xsh-bridge-mcp) | 0 | 2026-12-08 | 2026-12-08 | Drive a logged-in Xshell session on a Windows VM as MCP tools - let AI agents run commands and read terminal output on servers behind bastion/zero-trust gateways |
| 205 | [GaoYangBenYang/dsh-plugin-link](https://github.com/GaoYangBenYang/dsh-plugin-link) | 0 | 2026-12-07 | 2026-12-08 | 用微信或 QQ 与本地 DSH 对话：扫码即连，只出站、不需要公网。 |
| 206 | [gehennawu/dsh-acp-agy](https://github.com/gehennawu/dsh-acp-agy) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness (DSH)  的 Antigravity 侧栏聊天插件丨 An unofficial Antigravity chat sidebar for DeepSeek Harness . |
| 207 | [geluoruixilan444-jpg/dsh-skillgarden](https://github.com/geluoruixilan444-jpg/dsh-skillgarden) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness 的技能花园：一次任务换了路线才跑通时，把那条经验并进对应的主题 skill（而不是每次存一个新文件），写盘前先问你保不保留。 |
| 208 | [guguthecoder/dsh-tool-notepad](https://github.com/guguthecoder/dsh-tool-notepad) | 0 | 2026-12-06 | 2026-12-09 | A multi-note notepad in the left sidebar of the DeepSeek Harness Web UI · 左侧栏笔记本 |
| 209 | [gujiayang890218-ctrl/dsh-findskills](https://github.com/gujiayang890218-ctrl/dsh-findskills) | 0 | 2026-12-08 | 2026-12-09 | 从git上搜索、学习的技能 |
| 210 | [GUODnuli/dsh-heic-preview](https://github.com/GUODnuli/dsh-heic-preview) | 0 | 2026-12-07 | 2026-12-08 | Seamless HEIC/HEIF photo drag &amp; drop composer thumbnails and zoomable right-sidebar preview plugin for DeepSeek Harness (DSH) |
| 211 | [H1d3rOne/dsh-network-proxy](https://github.com/H1d3rOne/dsh-network-proxy) | 0 | 2026-12-07 | 2026-12-08 | Configurable HTTP proxy routing for DeepSeek Harness |
| 212 | [hamjja/dsh-cot-translation-fast](https://github.com/hamjja/dsh-cot-translation-fast) | 0 | 2026-12-08 | 2026-12-09 | Streaming Chinese translation of DeepSeek Harness reasoning, with newest-block priority. |
| 213 | [Harrypotttttttter/agent-skills-showcase](https://github.com/Harrypotttttttter/agent-skills-showcase) | 0 | 2026-11-18 | 2026-12-08 | 可直接安装的 AI Agent 技能作品集：网文写作质检、购房砍价、孕产陪伴、3D资产交付、可渲染行文 |
| 214 | [hds1989824/dsh-agent-search](https://github.com/hds1989824/dsh-agent-search) | 0 | 2026-12-08 | 2026-12-09 | DSH bundle: fuzzy search across local agent-client sessions and file reverse lookup |
| 215 | [hell13627/dsh-composer-snow](https://github.com/hell13627/dsh-composer-snow) | 0 | 2026-12-07 | 2026-12-08 | Antigravity-style seasonal snowdrift, typing snow puffs, and frost for the DeepSeek Harness composer. |
| 216 | [hhfcjkut/dsh-tools-group](https://github.com/hhfcjkut/dsh-tools-group) | 0 | 2026-12-07 | 2026-12-08 | Tools Group — on-demand tool families for DeepSeek Harness: hide heavy tools behind one small label tool each, keep every prompt small. |
| 217 | [HiBer2007/dsh-retry-now](https://github.com/HiBer2007/dsh-retry-now) | 0 | 2026-12-08 | 2026-12-09 | DSH plugin: retry a stalled model request, continue a failed turn, and resume a failed subagent - all without adding a user message. |
| 218 | [hifengzy/dsh-dynamic-workflow](https://github.com/hifengzy/dsh-dynamic-workflow) | 0 | 2026-12-01 | 2026-12-08 | Dynamic workflow engine plugin for DeepSeek Harness: deterministic TypeScript orchestration over real subagent sessions |
| 219 | [hitangjun/dsh-theme-kit](https://github.com/hitangjun/dsh-theme-kit) | 0 | 2026-12-08 | 2026-12-09 | Theme Kit for DeepSeek Harness: pick any accent color and derive matching light and dark palettes |
| 220 | [hzdw327/dsh-finance-review](https://github.com/hzdw327/dsh-finance-review) | 0 | 2026-12-08 | 2026-12-08 | 财务核查与制表技能：账龄分档、调整分录、勾稽核对，交付带校验页 / DSH skill for finance review |
| 221 | [iamppt/dsh-art-studio](https://github.com/iamppt/dsh-art-studio) | 0 | 2026-12-07 | 2026-12-08 | DSH 画室：三套手绘主题 + 任意图片即主题（字体/侧栏/字色随图变化），附视频剪辑工作台 |
| 222 | [iamwuzhanglin/dsh-session-recycler-cross](https://github.com/iamwuzhanglin/dsh-session-recycler-cross) | 0 | 2026-11-03 | 2026-12-09 | Real session deletion for DeepSeek Harness: delete a conversation record from the Web UI, with a trash bin to restore or purge it. |
| 223 | [ilharp/dsh-im-more](https://github.com/ilharp/dsh-im-more) | 0 | 2026-11-28 | 2026-12-09 | More adapters for official dsh-im, including OneBot, Milky, Telegram, Slack, Discord, DingTalk, KOOK, Zulip, Mail, Matrix, LINE, WhatsApp, WeCom |
| 224 | [iTraceur/dsh-voice-to-text](https://github.com/iTraceur/dsh-voice-to-text) | 0 | 2026-12-07 | 2026-12-09 | DeepSeek Harness 语音转逐字稿插件：支持本地 Whisper / Paraformer 和云端 ASR 模型，把音频/视频转成带说话人分离、带时间戳的逐字稿，含工作台、播放器与 Agent 工具。 |
| 225 | [Jacendev/dsh-timewindow-runner](https://github.com/Jacendev/dsh-timewindow-runner) | 0 | 2026-12-08 | 2026-12-08 | Time-window executor for DeepSeek Harness: queue chat and Goal tasks until a configured time window opens, with zero model requests while it is closed. ｜ 为 DeepSeek Harness 提供时间窗执行器：把对话与 Goal 任务排队到时间窗开启后执行，窗口关闭期间不产生任何模型请求。 |
| 226 | [Jellydidy/dsh-task-board](https://github.com/Jellydidy/dsh-task-board) | 0 | 2026-12-07 | 2026-12-08 | A local-first visual Kanban task board plugin for DeepSeek Harness with weekly completion stats, weather &amp; daily quotes. |
| 227 | [jiboda394-glitch/dsh-daily-report](https://github.com/jiboda394-glitch/dsh-daily-report) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness 日报/待办/学习/周记录插件：桌面常驻卡片、原生提醒、学习进度与联网名言 |
| 228 | [jiboda394-glitch/dsh-healthylife](https://github.com/jiboda394-glitch/dsh-healthylife) | 0 | 2026-11-13 | 2026-12-08 | DeepSeek Harness 插件：按周设置的宵禁守护，到点提醒、倒计时关机、取消配额与登录限制 |
| 229 | [jiezhiyong/dsh-webhook-trigger](https://github.com/jiezhiyong/dsh-webhook-trigger) | 0 | 2026-12-04 | 2026-12-08 | Receive webhook messages and open a new DSH session. |
| 230 | [jihulab-com/dsh-gitlab-dap](https://github.com/jihulab-com/dsh-gitlab-dap) | 0 | 2026-12-08 | 2026-12-09 | GitLab MR summaries and durable GitLab Duo (DAP) code reviews for DeepSeek Harness |
| 231 | [JiuYou-hub/dsh-workbench-plugin](https://github.com/JiuYou-hub/dsh-workbench-plugin) | 0 | 2026-12-08 | 2026-12-09 | DSH 工作台：把 DeepSeek Harness 变成多项目工作台 · A multi-project workbench plugin for DeepSeek Harness |
| 232 | [Jiyr0119/dsh-git-review](https://github.com/Jiyr0119/dsh-git-review) | 0 | 2026-12-01 | 2026-12-08 | Git change review for the DeepSeek Harness Web UI: a right-sidebar tab listing working-tree changes with unified diffs, stage/unstage/commit through the platform subprocess seam. |
| 233 | [Jiyr0119/dsh-plugin-starter](https://github.com/Jiyr0119/dsh-plugin-starter) | 0 | 2026-11-30 | 2026-12-08 | Native DeepSeek Harness plugin starter: Host Config + Typert Remote, right-sidebar tab, 8 locales, tsdown build, tests and CI. |
| 234 | [Jiyr0119/dsh-write-gate](https://github.com/Jiyr0119/dsh-write-gate) | 0 | 2026-12-01 | 2026-12-08 | Pre-write approval gate for the DeepSeek Harness: asks before write/edit/apply_patch run, with path allowlists and a bounded preview in the approval text. |
| 235 | [Joanna521/dsh-bigfile-clear](https://github.com/Joanna521/dsh-bigfile-clear) | 0 | 2026-12-08 | 2026-12-09 | Large file cleaner for DeepSeek Harness — scans local drives for non-system files above 200MB and batch-deletes them |
| 236 | [Joe-zhouman/dsh-local-prompt-menu](https://github.com/Joe-zhouman/dsh-local-prompt-menu) | 0 | 2026-12-07 | 2026-12-08 | 给 DeepSeek Harness 输入框加一个可搜索的常备提示词库：工具条按钮 + 浮层插入到光标处，提示词在设置页里编辑 |
| 237 | [Jon-Gaara/dsh-agent-orchestrator](https://github.com/Jon-Gaara/dsh-agent-orchestrator) | 0 | 2026-12-07 | 2026-12-08 | Router/Worker super-agent orchestration for DeepSeek Harness |
| 238 | [k19810703/dsh-gold](https://github.com/k19810703/dsh-gold) | 0 | 2026-12-08 | 2026-12-08 | DeepSeek Harness 插件：gold_quote 工具，一次取回沪金99与伦敦金现货行情并折算人民币/克 |
| 239 | [kasanir/dsh-agent-office](https://github.com/kasanir/dsh-agent-office) | 0 | 2026-12-08 | 2026-12-09 | Animated pixel-art office for DeepSeek Harness Agent Teams: the team at desks, a live task board, an agent chat, and what every agent is doing. |
| 240 | [Kelsonz/dsh-assets-view](https://github.com/Kelsonz/dsh-assets-view) | 0 | 2026-12-08 | 2026-12-09 | Conversation Assets tab for DeepSeek Harness: filters, native macOS share/AirDrop, copy and reveal. |
| 241 | [Kelsonz/dsh-pulse-harness-plugin](https://github.com/Kelsonz/dsh-pulse-harness-plugin) | 0 | 2026-12-07 | 2026-12-08 | Floating DeepSeek Pulse card for the DeepSeek Harness Web UI. Companion to the native macOS app. |
| 242 | [Kendery/memory-plugin](https://github.com/Kendery/memory-plugin) | 0 | 2026-12-08 | 2026-12-08 | DeepSeek Harness 的本地优先记忆插件：跨会话记忆、SQLite/JSON 存储、记日/待办与归档 |
| 243 | [KeyboardPrince/dsh-chat-polish](https://github.com/KeyboardPrince/dsh-chat-polish) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness 聊天润色插件：在聊天输入框中添加一键 AI 润色按钮，支持两步自动分档、代码块物理保护与独立润色模型配置。 |
| 244 | [KeyboardPrince/dsh-memora](https://github.com/KeyboardPrince/dsh-memora) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness 跨会话记忆与人格插件：四份透明本地 Markdown 文档、FTS5 + 本地向量原话检索、密钥防泄漏护栏与原生工作台。 |
| 245 | [KeyboardPrince/dsh-session-hub](https://github.com/KeyboardPrince/dsh-session-hub) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness 会话管理中枢插件：在会话行菜单提供永久删除会话（彻底销毁日志目录、投影缓存与回退快照，级联清理子代理并支持孤儿清扫），并按最近活动自动排列侧边栏工作区。 |
| 246 | [KimberMIN/dsh-chat-actions](https://github.com/KimberMIN/dsh-chat-actions) | 0 | 2026-12-08 | 2026-12-09 | Three always-visible actions after every reply in DeepSeek Harness: copy text, copy formatted, create task branch. |
| 247 | [klebreis-fisher-martin/ds-supermemory](https://github.com/klebreis-fisher-martin/ds-supermemory) | 0 | 2026-12-08 | 2026-12-09 | Layered, human-readable long-term memory for DSH - shared with a Coopanion desktop pet over the same markdown files. |
| 248 | [laoyingfuhuole/dsh-antigravity-bridge](https://github.com/laoyingfuhuole/dsh-antigravity-bridge) | 0 | 2026-12-08 | 2026-12-09 | 面向 DeepSeek Harness 桌面端的本机私有工作区桥接插件，让 Antigravity 等主 Agent 直接在指定工作区创建或续聊原生对话，复用已装插件、官方渠道与工作区隔离记忆。 |
| 249 | [laraveladmin-cn/dsh-files-workbench](https://github.com/laraveladmin-cn/dsh-files-workbench) | 0 | 2026-12-08 | 2026-12-09 | A DSH right-sidebar workbench: pin a workspace file tree, preview files in their own tab with in-place updates, and split the sidebar with one click — 19 UI languages. |
| 250 | [lastkimi/dsh-janus](https://github.com/lastkimi/dsh-janus) | 0 | 2026-12-08 | 2026-12-09 | Zero-drift MCP KV-Cache shield, Dual-Channel Chrome CDP Computer Use (1-turn PTC + 0 focus steals), Vision-Bypass gateway &amp; atomic RL rollback plugin for DeepSeek Harness (dsh). |
| 251 | [Leviathan916/dah-Go-go-Soul](https://github.com/Leviathan916/dah-Go-go-Soul) | 0 | 2026-12-07 | 2026-12-09 | 棋魂 · dah-Go-go Soul — 基于本地 KataGo 的 DSH 围棋分析插件与研究工作台（开源预览 v0.5.1） |
| 252 | [LGZX2233/dsh-xiaobai-ledger](https://github.com/LGZX2233/dsh-xiaobai-ledger) | 0 | 2026-12-07 | 2026-12-08 | Local SQLite engineering ledger and workbench for DSH: module dependency map, requirement version diff, human approval snapshots, and SHA-256 cross-session handoffs. |
| 253 | [Lh1314-China/dsh-firefly-simulator-lh](https://github.com/Lh1314-China/dsh-firefly-simulator-lh) | 0 | 2026-12-07 | 2026-12-08 | 崩铁流萤世界模拟器（0.9.0 干净重建仓库）：世界/演绎/记忆/世界线/流萤面板。非官方同人。 |
| 254 | [Lime634/dsh-scribe](https://github.com/Lime634/dsh-scribe) | 0 | 2026-12-08 | 2026-12-09 | 把会话与文档蒸馏成可交付 OKF 知识包的 DeepSeek Harness 插件 |
| 255 | [Lin928rain/DSH-PTCWork](https://github.com/Lin928rain/DSH-PTCWork) | 0 | 2026-12-07 | 2026-12-08 | Persistent, project-scoped PTC scripts for DeepSeek Harness |
| 256 | [ling5717/dsh-icm-architect](https://github.com/ling5717/dsh-icm-architect) | 0 | 2026-12-07 | 2026-12-08 | ICM Architect for DeepSeek Harness |
| 257 | [lingda-ai/dsh-desktop](https://github.com/lingda-ai/dsh-desktop) | 0 | 2026-12-08 | 2026-12-09 | Lingda DSH Desktop — a cross-platform desktop client for the DeepSeek Harness runtime |
| 258 | [lingxiao-daniel/dsh-personal-workbench-zentao](https://github.com/lingxiao-daniel/dsh-personal-workbench-zentao) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness 个人工作台：禅道缺陷/任务 + 线下任务统一总览，可配置风险提醒 |
| 259 | [Linianfan/dsh-skills-guard](https://github.com/Linianfan/dsh-skills-guard) | 0 | 2026-12-07 | 2026-12-08 | High-precision skill &amp; plugin trigger router, progressive compact loader, and dynamic unload lifecycle guard for DeepSeek Harness (dsh) |
| 260 | [linjiulinwu-ui/dsh-refract-studio](https://github.com/linjiulinwu-ui/dsh-refract-studio) | 0 | 2026-12-07 | 2026-12-08 | Deterministic natural-language UI editing for DeepSeek Harness: five phone templates, offline editor/prototype exporter, three model tools. |
| 261 | [linkalkallin2003/dsh-pet-look](https://github.com/linkalkallin2003/dsh-pet-look) | 0 | 2026-12-08 | 2026-12-09 | 看一眼当前窗口，让桌宠评论一句。省 token 的 dsh-pet 插件。Peek at your active window and let dsh-pet comment, token-frugal. |
| 262 | [liudawei889977-lang/dsh-habit-memory](https://github.com/liudawei889977-lang/dsh-habit-memory) | 0 | 2026-12-08 | 2026-12-09 | DSH plugin: summarize per-session AI usage habits into reviewable drafts; approved summaries become long-term memory injected into the system prompt. DSH 插件：按会话总结 AI 使用习惯，经本人审核后注入系统提示词。 |
| 263 | [liuhange789/dsh-aftersales-followup](https://github.com/liuhange789/dsh-aftersales-followup) | 0 | 2026-12-07 | 2026-12-08 | 售后回访与流失预警 — 导入客户与最近交易日期，按行业复购周期标记即将沉默/已沉默/高危流失，生成每日该回访谁清单与话术建议，记录结果并调整下次优先级。只提醒，不自动外呼。 |
| 264 | [liuhange789/dsh-ar-chaser](https://github.com/liuhange789/dsh-ar-chaser) | 0 | 2026-12-07 | 2026-12-08 | 导入应收明细，每天早上告诉你今天该催谁、怎么催。账龄自动分级，话术自动生成。不替代你的财务系统，只补上「没人好意思开口催」的那一环。 |
| 265 | [liuhange789/dsh-customer-margin](https://github.com/liuhange789/dsh-customer-margin) | 0 | 2026-12-07 | 2026-12-08 | 单客户/单订单真实毛利计算：导入订单、材料成本、人工工时，输出客户毛利排行榜、订单红黑榜和亏损来源拆解。 |
| 266 | [liuhange789/dsh-employment-ledger](https://github.com/liuhange789/dsh-employment-ledger) | 0 | 2026-12-07 | 2026-12-08 | 用工台账与仲裁证据包 — 把劳动合同扫描件、考勤、工资、社保按员工姓名归集成本地台账，检查合同到期、社保断缴、连续缺勤，并按时间线导出带来源页码的用工证据包。输出为参考建议，不构成专业意见，最终决策由企业主/财务/法务确认。 |
| 267 | [liuhange789/dsh-payroll-suggest](https://github.com/liuhange789/dsh-payroll-suggest) | 0 | 2026-12-07 | 2026-12-08 | 调薪建议生成器：按岗位、工龄、绩效和城市/行业分位参考表给出调薪区间，最终调多少由老板拍板。 |
| 268 | [liuhange789/dsh-private-payment-sorter](https://github.com/liuhange789/dsh-private-payment-sorter) | 0 | 2026-12-07 | 2026-12-08 | 公私账混用识别与应收归集：导入银行/微信/支付宝流水，分出疑似经营收款、个人往来和待确认清单。 |
| 269 | [liuhange789/dsh-report-summarizer](https://github.com/liuhange789/dsh-report-summarizer) | 0 | 2026-12-07 | 2026-12-08 | 车间报工日报汇总 — 批量拖入微信群里的报工、领料、巡检照片，本地 OCR 后按工厂字段映射，先以待确认状态展示，勾选修正后输出 Markdown 日报与 CSV。图片不出本机。 |
| 270 | [liuhange789/dsh-store-inspection](https://github.com/liuhange789/dsh-store-inspection) | 0 | 2026-12-07 | 2026-12-08 | 门店巡店报告生成 — 预先定义检查项与拍照要求，店长按项上传照片，自动归类问题、生成整改任务（责任人/截止时间），输出可打印可转发的巡店报告。纯本地，不做 AI 识图。 |
| 271 | [liuhange789/dsh-supplier-reconciler](https://github.com/liuhange789/dsh-supplier-reconciler) | 0 | 2026-12-07 | 2026-12-08 | 供应商对账差异标记 — 导入送货单、发票、采购订单三组数据，按单号精确匹配，单号缺失时按供应商+金额+日期模糊匹配，自动输出漏发票、金额差异、日期延迟、数量差异清单，对得上的自动过。 |
| 272 | [liuhange789/dsh-wechat-deal-logger](https://github.com/liuhange789/dsh-wechat-deal-logger) | 0 | 2026-12-07 | 2026-12-08 | 微信熟人交易留痕整理：粘贴聊天片段，提取对方、事项、金额与约定时间，存本地 SQLite，可关键词检索。 |
| 273 | [liuyun847/dsh-plugins](https://github.com/liuyun847/dsh-plugins) | 0 | 2026-12-07 | 2026-12-08 | DSH（DeepSeek Harness）插件合集：20 个宿主插件与 Web 客户端插件合并为一个仓库，其中 dsh-host-task-board 与 dsh-client-ui-turn-chime 已弃用，保留供历史参考 |
| 274 | [LLL-lyh0/dsh-accelerator](https://github.com/LLL-lyh0/dsh-accelerator) | 0 | 2026-10-27 | 2026-12-09 | Local accelerator for DeepSeek Harness (dsh): loopback MITM proxy plus hosts bootstrap and node-pool selection for SNI blocking, with per-domain forwarding to an external HTTP/SOCKS5 upstream and a settings-page UI. |
| 275 | [LLL-lyh0/dsh-archived-digest](https://github.com/LLL-lyh0/dsh-archived-digest) | 0 | 2026-10-27 | 2026-12-09 | Long-term working memory for DeepSeek Harness (dsh): keep full session transcripts, distil them into memories, a fact ledger and reusable skills, and recall them from coarse to fine in later conversations. |
| 276 | [lmx494/dsh-session-search](https://github.com/lmx494/dsh-session-search) | 0 | 2026-12-07 | 2026-12-08 | Cross-session literal full-text search for DeepSeek Harness: substring matching over every session log (Chinese single characters included), hits shown as session title + role + snippet, one click jumps to the session and highlights the line. Read-only, local, worker-thread. |
| 277 | [LohriX/dsh-token-ledger](https://github.com/LohriX/dsh-token-ledger) | 0 | 2026-12-08 | 2026-12-09 | DSH 用量明细：按轮查看 token 消耗与人民币费用（设置页 + token_ledger 工具） |
| 278 | [lovelyxiyan/dsh-automation-results](https://github.com/lovelyxiyan/dsh-automation-results) | 0 | 2026-12-05 | 2026-12-08 | Every run of DSH's native automation tasks in one page, with the result that run produced. |
| 279 | [lumantir/pigmentum](https://github.com/lumantir/pigmentum) | 0 | 2026-12-07 | 2026-12-08 | Let any AI use Canva. You approve. A guard between any MCP client and Canva's official MCP server: approval in code before saving, deleting pages, commenting or publishing, export limits and a hash-chained journal. |
| 280 | [luorenyu/dsh-supertools](https://github.com/luorenyu/dsh-supertools) | 0 | 2026-11-14 | 2026-12-09 | Local productivity toolkit for DeepSeek Harness: conversation search, project search, editor and Git changes. |
| 281 | [lyjsyyds/dsh-blue-moon-translator](https://github.com/lyjsyyds/dsh-blue-moon-translator) | 0 | 2026-12-07 | 2026-12-08 | DSH 插件：Codex 风格的执行沟通——开工承接、阶段更新、结果与影响（蓝月翻译） |
| 282 | [LzuMxn/dsh-mingyuanhu](https://github.com/LzuMxn/dsh-mingyuanhu) | 0 | 2026-11-15 | 2026-12-09 | Sichuan University campus services for DeepSeek Harness: account sign-in, grades, timetables and electricity balance. |
| 283 | [MCviseron/dsh-qqbot-bridge](https://github.com/MCviseron/dsh-qqbot-bridge) | 0 | 2026-11-17 | 2026-12-09 | 用 QQ 直接和 DSH 里的 agent 对话：群里 @机器人 聊天，私聊里远程办公。 QQ 侧只做搬运，真正干活的是 DSH 里的 Session（有工具、有工作目录、有审批）。 |
| 284 | [mean179/dreamtrace](https://github.com/mean179/dreamtrace) | 0 | 2026-12-06 | 2026-12-09 | DreamTrace — per-workspace project memory, Zhihu knowledge-base recall, persona cards, and local two-persona conversations for DeepSeek Harness. |
| 285 | [megakruch-lab/dsh-plugin-agentsocial](https://github.com/megakruch-lab/dsh-plugin-agentsocial) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness plugin for AgentSocial: search, fetch, rate and publish anonymized agent skills over MCP |
| 286 | [MeliodasYa/dsh-diff-guard](https://github.com/MeliodasYa/dsh-diff-guard) | 0 | 2026-12-07 | 2026-12-08 | AI code review &amp; anti-silent-edit workbench for DeepSeek Harness: module-grouped diffs, static regression signal detection, hunk-level revert, and review feedback. |
| 287 | [MeliodasYa/dsh-paper-desk](https://github.com/MeliodasYa/dsh-paper-desk) | 0 | 2026-12-07 | 2026-12-08 | Bilingual academic paper &amp; research reading workbench for DeepSeek Harness: arXiv/Markdown/HTML import, paragraph-anchored notes, Ask-DSH routing, and BibTeX export. |
| 288 | [MeliodasYa/dsh-timeguard](https://github.com/MeliodasYa/dsh-timeguard) | 0 | 2026-12-07 | 2026-12-08 | AI safety time machine &amp; zero-token privacy firewall for DeepSeek Harness: pre-edit snapshots, unified diff rollback, and command/secret interception. |
| 289 | [MeliodasYa/dsh-token-lens](https://github.com/MeliodasYa/dsh-token-lens) | 0 | 2026-12-07 | 2026-12-08 | Live Token Microscope &amp; Prefix Cache Dashboard for DeepSeek Harness: tracks cache hit rate, context fill %, tool-call bloat attribution, and estimated savings. |
| 290 | [mentu420/dsh-run-scripts](https://github.com/mentu420/dsh-run-scripts) | 0 | 2026-12-07 | 2026-12-08 | Run npm scripts across every Git repository in your DeepSeek Harness workspace, with one floating run card. |
| 291 | [Minus77/dsh-opencode-sync](https://github.com/Minus77/dsh-opencode-sync) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness plugin: serves every OpenCode Go model through one picker group and keeps the catalog synced with the official OpenCode gateway. |
| 292 | [Minus77/dsh-pstack](https://github.com/Minus77/dsh-pstack) | 0 | 2026-12-07 | 2026-12-09 | pstack 的 DeepSeek Harness 非官方移植：60 个技能、22 个 playbook、24 条原则全量 DSH 化，pstack_agent 委派 + 按角色配模型，用过 pstack 的会话才出现执行视图 tab，附四道可验证的移植门禁。 |
| 293 | [miorin-chan/dsh-atlas-profile](https://github.com/miorin-chan/dsh-atlas-profile) | 0 | 2026-12-08 | 2026-12-09 | Manage Modular Improvement Plan experience profiles and high-level preferences from native Settings. |
| 294 | [miorin-chan/dsh-peak-clock](https://github.com/miorin-chan/dsh-peak-clock) | 0 | 2026-11-27 | 2026-12-09 | Shows DeepSeek peak, off-peak, and holiday hours above the sidebar account row as a 12-hour timeline or a compact text countdown. |
| 295 | [miorin-chan/dsh-plugin-entry](https://github.com/miorin-chan/dsh-plugin-entry) | 0 | 2026-12-08 | 2026-12-09 | Choose which tab opens from the Plugins button in the sidebar. |
| 296 | [miorin-chan/dsh-quiet-context-menu](https://github.com/miorin-chan/dsh-quiet-context-menu) | 0 | 2026-12-08 | 2026-12-09 | Suppresses accidental single-item native Copy context menus while preserving intentional selection copy, editable menus, and built-in context menus. |
| 297 | [miorin-chan/dsh-resonance](https://github.com/miorin-chan/dsh-resonance) | 0 | 2026-12-08 | 2026-12-09 | Read papers and ask the agent to respond with annotations. |
| 298 | [miorin-chan/dsh-sidebar-shortcut-swap](https://github.com/miorin-chan/dsh-sidebar-shortcut-swap) | 0 | 2026-12-08 | 2026-12-09 | Swaps the default left and right sidebar shortcuts when both still use their defaults. |
| 299 | [mirere-ts/dsh-dom-optimizer](https://github.com/mirere-ts/dsh-dom-optimizer) | 0 | 2026-12-06 | 2026-12-08 | Keeps long chats light: lets the browser skip offscreen conversation rows (DSH Web UI bundle). |
| 300 | [monta-6969/dsh-engineering-suite](https://github.com/monta-6969/dsh-engineering-suite) | 0 | 2026-12-08 | 2026-12-09 | 工程自动化统一插件包：复合子个体调度与双白板、FreeCAD 实时草稿板、SOLIDWORKS 建模/装配/3D 预览、EPLAN 电气绘图，以及统一工程账本工作流引擎。 |
| 301 | [Morpho0610/dsh-doubao-assistant](https://github.com/Morpho0610/dsh-doubao-assistant) | 0 | 2026-12-06 | 2026-12-09 | DSH 插件：豆包助手（扫码登录 doubao.com，提供对话、图片与视频生成） |
| 302 | [Morpho0610/dsh-memory](https://github.com/Morpho0610/dsh-memory) | 0 | 2026-12-03 | 2026-12-09 | DSH 插件：跨会话持久记忆（SQLite + FTS5 + sqlite-vec 混合召回，工作区隔离，偏好变更自动失效，纯本地 CPU 推理） |
| 303 | [Morpho0610/dsh-siyuan-mcp](https://github.com/Morpho0610/dsh-siyuan-mcp) | 0 | 2026-12-08 | 2026-12-09 | DSH 插件：连接思源笔记 MCP（可配服务器地址与 API Token、删除保护、内置使用指南） |
| 304 | [morphz-ai/morphize](https://github.com/morphz-ai/morphize) | 0 | 2026-12-08 | 2026-12-09 | Structured Context Engine for AI Agents |
| 305 | [MorseWayne/dsh-paste-as-file](https://github.com/MorseWayne/dsh-paste-as-file) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness (DSH) Web plugin: auto-convert long text pastes into read-only file attachments with undo, Shift-bypass, smart extensions, and visual settings. |
| 306 | [moving-hawk/dsh-annotate](https://github.com/moving-hawk/dsh-annotate) | 0 | 2026-12-07 | 2026-12-08 | 面向公式阅读的DSH插件 |
| 307 | [Moxise/dsh-erw-bridge](https://github.com/Moxise/dsh-erw-bridge) | 0 | 2026-12-08 | 2026-12-08 | DeepSeek Harness 与「工程科研工作台」联动插件：会话归档为知识条目 + 右侧栏科研仪表盘 + 文献 AI 拆解 |
| 308 | [Mr-ZBH/dsh-account-vault](https://github.com/Mr-ZBH/dsh-account-vault) | 0 | 2026-12-07 | 2026-12-08 | Account &amp; password vault for DSH Web — save accounts with a usage description and let the assistant fetch a credential for the current task. AES-256-GCM at rest. |
| 309 | [Mr-ZBH/dsh-git-quick-push](https://github.com/Mr-ZBH/dsh-git-quick-push) | 0 | 2026-12-07 | 2026-12-08 | One-shot git for DSH — stage, commit, fetch and push in a single agent tool call (git_quick_push). |
| 310 | [Mr-ZBH/dsh-keyword-directory](https://github.com/Mr-ZBH/dsh-keyword-directory) | 0 | 2026-12-07 | 2026-12-08 | Keyword → working-directory groups for DSH Web — map a keyword to project directories and let the agent work across a group. |
| 311 | [Mr54233/dsh-launch-at-login](https://github.com/Mr54233/dsh-launch-at-login) | 0 | 2026-12-04 | 2026-12-08 | DeepSeek Harness Desktop: Windows launch-at-login toggle in Settings (registry Run key) + autostart_manage agent tool |
| 312 | [mrbISNB/dsh-session-cleaner](https://github.com/mrbISNB/dsh-session-cleaner) | 0 | 2026-12-08 | 2026-12-09 | DSH 会话管理插件：批量查看、搜索、导出与安全删除 DSH 会话（多版本兼容） |
| 313 | [MrLiushimin/dsh-resource-nav](https://github.com/MrLiushimin/dsh-resource-nav) | 0 | 2026-12-08 | 2026-12-09 | Sidebar resource navigator for DeepSeek Harness: URLs, files, folders, apps, text and commands in nested groups, each opened with the program you pick. |
| 314 | [MuShan-bit/dsh-plugin-no-workspace](https://github.com/MuShan-bit/dsh-plugin-no-workspace) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness plugin: new sessions default to no workspace and run in their own dated, auto-numbered scratch directory. |
| 315 | [natgurlain/dsh-backup-model](https://github.com/natgurlain/dsh-backup-model) | 0 | 2026-12-08 | 2026-12-09 | Backup model for DeepSeek Harness: when a model server can't be reached, requests go to a model you chose |
| 316 | [natgurlain/dsh-code-checker](https://github.com/natgurlain/dsh-code-checker) | 0 | 2026-12-08 | 2026-12-09 | Code checks for DeepSeek Harness: the agent sees the type errors and missing imports an edit introduced, right after the edit |
| 317 | [natgurlain/dsh-health-check](https://github.com/natgurlain/dsh-health-check) | 0 | 2026-12-08 | 2026-12-09 | Health check for DeepSeek Harness: one page showing whether models, plugins, SSH hosts and the browser work |
| 318 | [natgurlain/dsh-prompt-improver](https://github.com/natgurlain/dsh-prompt-improver) | 0 | 2026-12-08 | 2026-12-09 | Improve button for the DeepSeek Harness composer: rewrites your draft using your project's real files and the conversation, on click or on send |
| 319 | [NiceMatrix-Technologies/omnifire-dsh-plugin](https://github.com/NiceMatrix-Technologies/omnifire-dsh-plugin) | 0 | 2026-12-05 | 2026-12-09 | OmniFire plugin for DeepSeek Harness (dsh): draft, schedule and publish social media posts, reply to comments and reviews, and track results. |
| 320 | [nickevin/dsh-recursive-skills](https://github.com/nickevin/dsh-recursive-skills) | 0 | 2026-12-07 | 2026-12-08 | Recursive nested SKILL.md discovery provider for DeepSeek Harness |
| 321 | [nircikt/dsh-GitHub](https://github.com/nircikt/dsh-GitHub) | 0 | 2026-12-07 | 2026-12-08 | Session-level GitHub superagent for DeepSeek Harness: watch issues and PR responses, wake the session only when it is idle, and close the loop with ack labels. |
| 322 | [nocmk2/dsh-purifier](https://github.com/nocmk2/dsh-purifier) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness (DSH) Web profile bundle: transparent sidebar, Command Deck, Vim layer, composer flow edge, session import, and Purifier Core modes (Protoss/Zerg/Terran) |
| 323 | [NoTimur/dsh-storyreel](https://github.com/NoTimur/dsh-storyreel) | 0 | 2026-12-08 | 2026-12-09 | StoryReel — a vertical story-video studio for DeepSeek Harness: write 2D short-form series, render 9:16 MP4 parts with captions and score, and watch them inside DSH. |
| 324 | [nuke09040317-commits/math-research](https://github.com/nuke09040317-commits/math-research) | 0 | 2026-12-08 | 2026-12-09 | Low-RAM, token-frugal AI math research + Math-to-Code for 8-16 GB Windows, zero third-party deps. DSH plugin &amp; portable skill: memory-capped Lean 4 runner, log summarizer (~24x), axiom/anti-cheat auditor, 28 pitfalls, oracle tests. |
| 325 | [OldCat-CN/dsh-image-wheel-zoom](https://github.com/OldCat-CN/dsh-image-wheel-zoom) | 0 | 2026-12-08 | 2026-12-09 | 在DSH会话里点击图片打开大图预览后，滚动鼠标滚轮即可围绕光标缩放 |
| 326 | [OldCat-CN/dsh-longshot](https://github.com/OldCat-CN/dsh-longshot) | 0 | 2026-12-08 | 2026-12-09 | 把对话里选中的消息按顺序拼接成一张完整的长截图，支持复制到剪贴板、保存到会话工作目录，或另存为 |
| 327 | [PABIPRG/investment-research-agent](https://github.com/PABIPRG/investment-research-agent) | 0 | 2026-11-25 | 2026-12-08 | 投研智能体 |
| 328 | [panmaci4676/dsh-xinqi-live2d](https://github.com/panmaci4676/dsh-xinqi-live2d) | 0 | 2026-11-27 | 2026-12-08 | DSH 情绪 Live2D 挂件：每轮回复打情绪标签，右上角模型实时换表情。挂件跑在独立 iframe 里，不会拖垮 DSH。 |
| 329 | [paoxiao1111-hub/dsh-serial-bench](https://github.com/paoxiao1111-hub/dsh-serial-bench) | 0 | 2026-12-08 | 2026-12-09 | AI-native serial workbench for DeepSeek Harness: one shared port, an execution rail for agent actions, context-aware tools, emergency stop, and a dockable debug panel. |
| 330 | [Paroca72/dsh-openrouter-cost-guard](https://github.com/Paroca72/dsh-openrouter-cost-guard) | 0 | 2026-12-07 | 2026-12-09 | A green/red dot before the composer model name that flags OpenRouter calls routed to a provider priced at least twice the cheapest available endpoint, plus a per-session routing selector (Standard, Nitro, Floor, Cap, Auto). |
| 331 | [pcc-258/glint](https://github.com/pcc-258/glint) | 0 | 2026-12-08 | 2026-12-09 | Computer use for AI agents on macOS — background window automation with its own pointer. Never moves your cursor or steals focus. |
| 332 | [pengwow/MoTai](https://github.com/pengwow/MoTai) | 0 | 2026-12-08 | 2026-12-09 | 墨台 a novel-writing workbench |
| 333 | [pillumina/dsh-session-tidy](https://github.com/pillumina/dsh-session-tidy) | 0 | 2026-12-08 | 2026-12-09 | A right-sidebar panel for DeepSeek Harness that keeps a long session list workable: it sorts sessions into suggested, held back, active, and archived with a reason on every row, and archives, pins, or restores them in bulk. |
| 334 | [pilot1992/dsh-android-forge](https://github.com/pilot1992/dsh-android-forge) | 0 | 2026-12-08 | 2026-12-09 | Android workshop for DeepSeek Harness: a core plugin plus optional AVD, build, toolchain, MuMu and third-party emulator packages. |
| 335 | [PlasmaPerfuma/dsh-model-hide](https://github.com/PlasmaPerfuma/dsh-model-hide) | 0 | 2026-12-08 | 2026-12-09 | Hide models from the DeepSeek Harness model picker with an eye toggle on each model row; configuration stays untouched. |
| 336 | [potacotion/dsh-document-skill-bridge](https://github.com/potacotion/dsh-document-skill-bridge) | 0 | 2026-12-07 | 2026-12-08 | DSH plugin: let third-party document skills (e.g. officecli) activate built-in tool-office / tool-document without cloning agent presets |
| 337 | [printf200/echostudio-skills](https://github.com/printf200/echostudio-skills) | 0 | 2026-12-08 | 2026-12-08 | Official EchoStudio AI Agent Skills for WorkBuddy, DeepSeek Harness (dsh), Claude Code &amp; OpenClaw — Douyin viral shooting playbooks &amp; AI novel studio |
| 338 | [proktophantasmist/dsh-izanami-kai](https://github.com/proktophantasmist/dsh-izanami-kai) | 0 | 2026-12-05 | 2026-12-08 | 拦下同一工具、同一参数的重复调用：第二次起不再执行，重复到上限时收束本轮，让模型停下来。 |
| 339 | [pykkkkk/dsh-personal-skill-generator](https://github.com/pykkkkk/dsh-personal-skill-generator) | 0 | 2026-12-04 | 2026-12-08 | Personal skill versions : copy a base skill, overlay your own rules, Skill个人化助手：从通用skill到个人专属的skill |
| 340 | [qcy-good/prompt-vault](https://github.com/qcy-good/prompt-vault) | 0 | 2026-12-07 | 2026-12-08 | Prompt library for the DeepSeek Harness composer: insert saved prompts at the cursor from the input tool row. |
| 341 | [qingweimahuadong/dsh-conversation-snapshot-restore-delete](https://github.com/qingweimahuadong/dsh-conversation-snapshot-restore-delete) | 0 | 2026-12-07 | 2026-12-08 | Snapshots every new conversation, rolls it back together with its files, deletes old conversations without residue, and restores full DSH backups. |
| 342 | [qkxyanimax/dsh-chat-wallpaper](https://github.com/qkxyanimax/dsh-chat-wallpaper) | 0 | 2026-12-06 | 2026-12-09 | 对话框背景：给 DeepSeek Harness 的对话列铺一张壁纸，支持遮罩、缩放取景、幻灯片与只看壁纸模式。 |
| 343 | [Rad-Weed/dsh-cua-driver](https://github.com/Rad-Weed/dsh-cua-driver) | 0 | 2026-12-08 | 2026-12-09 | Cua Driver computer-use plugin for DeepSeek Harness: 25 tools, element-first addressing, background-first input, CDP browser route. |
| 344 | [Red-eyed-fruit-flyProMax/dsh-osr6](https://github.com/Red-eyed-fruit-flyProMax/dsh-osr6) | 0 | 2026-12-08 | 2026-12-09 | DSH NEXT 插件：关键词驱动六轴设备 + 六轴手动控轴 |
| 345 | [Refreshing-CZQ/dsh-text-polish](https://github.com/Refreshing-CZQ/dsh-text-polish) | 0 | 2026-12-07 | 2026-12-08 | 侧栏「语言打磨」面板：粘一段要发出去的中文话术，按 text-polish 规则库改一版，可选填期望/背景。A sidebar message-polishing panel for DeepSeek Harness. |
| 346 | [Resonanz-3217/dsh-division-ui](https://github.com/Resonanz-3217/dsh-division-ui) | 0 | 2026-12-07 | 2026-12-08 | A Tom Clancy's The Division (SHD) skin for DeepSeek Harness — street-chart backdrop, boot sequence, and its own settings page.《全境封锁》风格界面皮肤，用于 DeepSeek Harness：街区地图背景、启动序列、独立设置页。 |
| 347 | [robincsgo/dsh-in-conversation-search](https://github.com/robincsgo/dsh-in-conversation-search) | 0 | 2026-12-08 | 2026-12-09 | WorkBuddy-style Ctrl+F in-conversation search for DeepSeek Harness: highlight all matches, prev/next navigation, regex and case options, auto-loads older turns. |
| 348 | [ruochen361/dsh-attention-hub](https://github.com/ruochen361/dsh-attention-hub) | 0 | 2026-11-27 | 2026-12-08 | 把挂起的审批、等你回答的提问和跑完的会话，变成看得见的注意力信号——未读点、桌面通知、待拍板收件箱，可选批量放行。 |
| 349 | [ruochen361/dsh-handover](https://github.com/ruochen361/dsh-handover) | 0 | 2026-12-08 | 2026-12-09 | Turn a finished conversation into a self-contained task brief and open it as an editable draft in a new session — hand off work without carrying the full history. |
| 350 | [ruyuhuang03-lang/dsh-hotspot-tracker](https://github.com/ruyuhuang03-lang/dsh-hotspot-tracker) | 0 | 2026-12-08 | 2026-12-09 | 热点追踪器 · DSH 插件：输入主题 → AI 生成关键词 → 抓取小红书/抖音/B站 → 去重写入飞书多维表格 → 内容级拆解 |
| 351 | [s1lencewill/dsh-sirchmunk-knowledge](https://github.com/s1lencewill/dsh-sirchmunk-knowledge) | 0 | 2026-10-10 | 2026-12-09 | DSH plugin for PDF and Markdown Q&amp;A with verifiable citations and source-page previews. |
| 352 | [SAIL-Fang/dsh-margin](https://github.com/SAIL-Fang/dsh-margin) | 0 | 2026-12-04 | 2026-12-09 | Codex-style sidebar forked chat, inline text selection annotations, latest-message in-place editing, and Cmd+F in-session search for DeepSeek Harness. |
| 353 | [sakaki141/DeepSeek-Steam-Style-Splash](https://github.com/sakaki141/DeepSeek-Steam-Style-Splash) | 0 | 2026-12-07 | 2026-12-08 | Full-screen Steam-style startup animation for DeepSeek Harness (DSH plugin). |
| 354 | [SamBanksChen/dsh-sambanks-session-manager](https://github.com/SamBanksChen/dsh-sambanks-session-manager) | 0 | 2026-12-07 | 2026-12-08 | DSH (DeepSeek Harness) 会话管理插件：侧栏工作区树、设置区会话管理、导入/导出、回溯/分叉，以及 19 个 session_* agent 工具 |
| 355 | [samsu305216/dsh-crosssession-memory](https://github.com/samsu305216/dsh-crosssession-memory) | 0 | 2026-12-07 | 2026-12-08 | Cross-window memory for DeepSeek Harness: archives conversation text and restores a layered digest per window profile. |
| 356 | [sankerXD/dsh-plugin-local-proxy](https://github.com/sankerXD/dsh-plugin-local-proxy) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness (DSH Next) local LLM proxy &amp; orchestrator plugin with per-session composer button, llama-swap support, and sandboxed local agent loop. |
| 357 | [seagoat/poe-copilot](https://github.com/seagoat/poe-copilot) | 0 | 2026-12-07 | 2026-12-09 | PoE1/PoE2 build copilot: shared runtime, MCP app server, DSH bundle, standalone web host, React panel. |
| 358 | [serein772/dsh-ccode](https://github.com/serein772/dsh-ccode) | 0 | 2026-12-08 | 2026-12-09 | CCode (api.ccode.si) 套餐接成 DSH 内置模型：进程内 loopback 转发 + 伪装官方客户端 UA + 逐模型可用性检测 |
| 359 | [shiliman/dsh-steam-sentry](https://github.com/shiliman/dsh-steam-sentry) | 0 | 2026-12-08 | 2026-12-09 | Steam 工坊哨兵：下载/更新 mod 时实时检测，扫描可疑可执行体、伪装后缀与脚本下载命令，并弹 Windows 卡片。深色/浅色 DSH 设置页控制面板。 |
| 360 | [showcodehk/dsh-acp-broker](https://github.com/showcodehk/dsh-acp-broker) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness (DSH) plugin that delegates complex, heavy and long-running tasks over ACP to a local Agent CLI, so the main agent only dispatches tasks and collects reports while its context window stays out of execution. |
| 361 | [Shuifa0422/dsh-strata-dock](https://github.com/Shuifa0422/dsh-strata-dock) | 0 | 2026-12-07 | 2026-12-08 | DSH status dock: live host CPU/RAM/GPU readouts and local Strata engine stage, decode, TTFT and prefill metrics under the input box. |
| 362 | [Simon404Error/dsh-sidebar-pins](https://github.com/Simon404Error/dsh-sidebar-pins) | 0 | 2026-12-08 | 2026-12-09 | 修复DSH左上角无法固定按钮的错误 |
| 363 | [siyuanyulinu/dsh-bridgedeck](https://github.com/siyuanyulinu/dsh-bridgedeck) | 0 | 2026-12-07 | 2026-12-08 | 原生 DeepSeek Harness（DSH）直连派单插件：零文件桥 MCP/HTTP/SSE 隔离执行 + 内嵌全中文控制台 + 通用外部 AI 调用 SKILL.md |
| 364 | [skyrocks/dsh-bailian-quota](https://github.com/skyrocks/dsh-bailian-quota) | 0 | 2026-12-01 | 2026-12-08 | DSH plugin: Alibaba Cloud Bailian Token Plan monthly quota dock with built-in console login |
| 365 | [skyrocks/dsh-model-provider-label](https://github.com/skyrocks/dsh-model-provider-label) | 0 | 2026-12-01 | 2026-12-08 | DeepSeek Harness plugin: 模型按钮显示「供应商 · 模型名」 |
| 366 | [slatiest/dsh-p5-bots](https://github.com/slatiest/dsh-p5-bots) | 0 | 2026-12-08 | 2026-12-09 | P5 怪盗团 · DeepSeek Harness 多智能体插件 |
| 367 | [slatiest/dsh-p5-theme](https://github.com/slatiest/dsh-p5-theme) | 0 | 2026-12-08 | 2026-12-09 | P5 主题插件 · DeepSeek Harness 桌面 Web 界面 |
| 368 | [songyang2026-yf/dshm-frpmini](https://github.com/songyang2026-yf/dshm-frpmini) | 0 | 2026-12-08 | 2026-12-09 | 纯 JS 的 frp 客户端插件：在 HarmonyOS 上为 DSH 控制台提供公网隧道（无需原生二进制） |
| 369 | [sorbte/dsh-search-relay](https://github.com/sorbte/dsh-search-relay) | 0 | 2026-12-06 | 2026-12-08 | Per-request direct or proxy egress for DeepSeek Harness web_fetch, plus a loopback proxy for AI-authored commands. |
| 370 | [StarsHarryZhu/dsh-llama.cpp](https://github.com/StarsHarryZhu/dsh-llama.cpp) | 0 | 2026-12-07 | 2026-12-08 | Run local GGUF models in DeepSeek Harness with the plugin's own llama.cpp engine. Each model gets its own llama-server process, every parameter lives on a settings page, and running models appear in the model picker with streaming, tool calls, reasoning and image input. |
| 371 | [Suliveon/dsh-stock-watchlist](https://github.com/Suliveon/dsh-stock-watchlist) | 0 | 2026-12-08 | 2026-12-09 | DSH 侧边栏「股票」入口：自选股实时行情，东方财富/腾讯/新浪多源降级，免 API Key |
| 372 | [sumxbs/dsh-silent-completion-guard](https://github.com/sumxbs/dsh-silent-completion-guard) | 0 | 2026-12-07 | 2026-12-08 | Zero-dependency DeepSeek Harness (dsh) Cordis plugin that rewrites reasoning-only or empty-text stops into EMPTY_RESPONSE for automatic retry. |
| 373 | [Swipa5fox/dsh-plugin-market-rebuild](https://github.com/Swipa5fox/dsh-plugin-market-rebuild) | 0 | 2026-12-07 | 2026-12-08 | DSH 插件市场（基于 @99galaxy/dsh-plugin-market 1.2.2 二次开发）：卡片浏览、详情页、README 实时渲染、一键安装 / 更新 / 卸载与趋势排行。 |
| 374 | [tachi-sheri/dsh-comfyui-canvas](https://github.com/tachi-sheri/dsh-comfyui-canvas) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness plugin: edit and run local ComfyUI workflows on a right-sidebar canvas, with agent tools that read, change, and execute the same workflow file. No external services, no API key — everything stays on 127.0.0.1. |
| 375 | [tanson515/dsh-mesh-inject](https://github.com/tanson515/dsh-mesh-inject) | 0 | 2026-12-07 | 2026-12-08 | Let other agents call into a DSH session and keep working - including desktop sessions. |
| 376 | [tendo518/DSH-Scholia](https://github.com/tendo518/DSH-Scholia) | 0 | 2026-12-08 | 2026-12-09 | Annotate LaTeX, Typst, and PDF in DeepSeek Harness and ask the agent to revise your documents. |
| 377 | [Theworld7/dsh-deepseek-cost](https://github.com/Theworld7/dsh-deepseek-cost) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness plugin: show the estimated DeepSeek token charge for each answer. |
| 378 | [Theworld7/dsh-minimax-quota](https://github.com/Theworld7/dsh-minimax-quota) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness Desktop plugin: MiniMax coding plan quota (5h and weekly) under the composer |
| 379 | [Theworld7/dsh-reflow](https://github.com/Theworld7/dsh-reflow) | 0 | 2026-12-08 | 2026-12-09 | A DeepSeek Harness (DSH) plugin that rewrites the composer draft with a fixed reflow skill, then replaces it or copies the result. |
| 380 | [Theworld7/dsh-user-bubble-markdown](https://github.com/Theworld7/dsh-user-bubble-markdown) | 0 | 2026-12-08 | 2026-12-09 | Render Markdown in DeepSeek Harness Desktop user message bubbles (headings, ordered/unordered lists, code, emphasis). |
| 381 | [Thomas114-xi/dsh-moods](https://github.com/Thomas114-xi/dsh-moods) | 0 | 2026-12-07 | 2026-12-09 | 给回复带上心情的 DSH 插件：九根心情轴跨轮累积、按时间回落，判断标准靠示例教。 |
| 382 | [tHu0620/select-explain](https://github.com/tHu0620/select-explain) | 0 | 2026-12-08 | 2026-12-09 | 选中任意应用里的文字，按热键让 DeepSeek 解释；答案窗口 + 桌宠朗读（Windows） |
| 383 | [tingfeng007/deepseek-creator-studio](https://github.com/tingfeng007/deepseek-creator-studio) | 0 | 2026-11-30 | 2026-12-09 | 文枢工坊（QuillAxis）— DeepSeek Harness 自媒体与小说全链路 AI 创作工作台插件：灵感雷达、公众号 10 版式 / 14 主题直推、小红书 1242×1656 本地高清信息图、长短篇小说封面工坊与只读 AI 顾问、双模型路由与安全确认门禁。 |
| 384 | [umaxzhao/dsh-voo](https://github.com/umaxzhao/dsh-voo) | 0 | 2026-12-07 | 2026-12-08 | VOO plugin for DeepSeek Harness: design editor in the sidebar, canvas MCP tools, and a local model bridge. |
| 385 | [vaspike/dsh-session-switcher](https://github.com/vaspike/dsh-session-switcher) | 0 | 2026-12-07 | 2026-12-08 | A keyboard-first session switcher plugin for the DeepSeek Harness GUI. |
| 386 | [veteranSalute/dsh-sidebar-workspace-filter](https://github.com/veteranSalute/dsh-sidebar-workspace-filter) | 0 | 2026-12-07 | 2026-12-08 | Choose which workspaces the DeepSeek Harness left sidebar lists. 选择 DSH 左侧栏显示哪些工作区。 |
| 387 | [vip-pan/dsh-speccode](https://github.com/vip-pan/dsh-speccode) | 0 | 2026-12-06 | 2026-12-08 | Speccode workflow-orchestration tools for DeepSeek Harness: MCP-backed engine verbs plus the 23 command playbooks |
| 388 | [Vist233/dsh-auto-review-redact](https://github.com/Vist233/dsh-auto-review-redact) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness (dsh) plugin: fail-closed tool-call safety review + transparent egress secret redaction (default-on, auto model) |
| 389 | [vitcourse/dsh-qoder-theme](https://github.com/vitcourse/dsh-qoder-theme) | 0 | 2026-12-08 | 2026-12-09 | dsh-qoder-theme |
| 390 | [Voilin-Yang/dsh-project-color-labels](https://github.com/Voilin-Yang/dsh-project-color-labels) | 0 | 2026-12-05 | 2026-12-08 | Sidebar color labels for DSH workspaces: a project row and all of its conversations share one background color, with 8 presets and a custom color picker. |
| 391 | [VZOyP05328pt741uaOe4bS/dsh-agent-cards](https://github.com/VZOyP05328pt741uaOe4bS/dsh-agent-cards) | 0 | 2026-12-08 | 2026-12-08 | User-defined agent personas for DeepSeek Harness: name a persona, write its prompt, switch it per conversation. |
| 392 | [wanzimaokylin/dsh-sidebar-cost](https://github.com/wanzimaokylin/dsh-sidebar-cost) | 0 | 2026-12-08 | 2026-12-09 | Show the estimated cost of each session next to its row in the DSH sidebar, computed from that session cumulative token usage. |
| 393 | [WhatCannotBeSaid/dsh-blog-desk](https://github.com/WhatCannotBeSaid/dsh-blog-desk) | 0 | 2026-12-08 | 2026-12-09 | 在 DeepSeek Harness 里写 Astro 博客文章的面板｜A writing desk for Astro blog posts inside DeepSeek Harness |
| 394 | [will2zhaoyc/dsh-hooks](https://github.com/will2zhaoyc/dsh-hooks) | 0 | 2026-12-07 | 2026-12-08 | Native DeepSeek Harness hooks engine with a Claude Code-compatible config |
| 395 | [williamjinq/dsh-artifact](https://github.com/williamjinq/dsh-artifact) | 0 | 2026-08-05 | 2026-12-08 | dsh 插件：文件交付协议——send_artifact 工具经 tool/result meta 携带结构化描述子，任意客户端可渲染 |
| 396 | [williamjinq/dsh-global-launcher](https://github.com/williamjinq/dsh-global-launcher) | 0 | 2026-11-10 | 2026-12-08 | A global hotkey that opens a small prompt bar from anywhere on your Mac and starts a DeepSeek Harness session with what you type. |
| 397 | [williamjinq/dsh-native-runtimes](https://github.com/williamjinq/dsh-native-runtimes) | 0 | 2026-11-10 | 2026-12-08 | Native Third-party Runtimes: let a DeepSeek Harness agent hand work to the Claude Code, Codex and ACP agents already installed on this machine, as threads it can follow up on. |
| 398 | [williamjinq/dsh-screen](https://github.com/williamjinq/dsh-screen) | 0 | 2026-11-10 | 2026-12-08 | Lets a DeepSeek Harness agent see what is on your screen right now, and (opt-in) remember what you looked at so it can answer "what was I doing". macOS, on-device. |
| 399 | [wincharm001/english-notes-wall](https://github.com/wincharm001/english-notes-wall) | 0 | 2026-11-24 | 2026-12-09 | 一个用于英语单词、词组、例句保存记忆的DeepSeek Harness插件。 |
| 400 | [windf1y/little-window](https://github.com/windf1y/little-window) | 0 | 2026-12-08 | 2026-12-09 | 简单的 DeepSeek Harness 浏览器插件，通过 CDP 连接本地 Chrome，支持页面操作、截图、Cookie 管理和网络请求查看 |
| 401 | [winniesi/dsh-clear-workspace](https://github.com/winniesi/dsh-clear-workspace) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness Web plugin: one button beside each workspace's “…” menu archives its older conversations, keeping the latest 10. Reversible; pinned and running conversations are kept. |
| 402 | [Wizard-Aox/dsh-composer-resize](https://github.com/Wizard-Aox/dsh-composer-resize) | 0 | 2026-11-29 | 2026-12-08 | Drag the composer top edge to resize it freely in DeepSeek Harness |
| 403 | [Wizard-Aox/dsh-memory-prompt](https://github.com/Wizard-Aox/dsh-memory-prompt) | 0 | 2026-11-14 | 2026-12-08 | Two-layer workspace memory for DeepSeek Harness: always-on facts plus on-demand notes |
| 404 | [Wizard-Aox/dsh-preset-tuning](https://github.com/Wizard-Aox/dsh-preset-tuning) | 0 | 2026-11-14 | 2026-12-08 | Per-preset tool filtering and skill hiding for DeepSeek Harness |
| 405 | [woodrex83/dsh-tidefish-memory](https://github.com/woodrex83/dsh-tidefish-memory) | 0 | 2026-12-06 | 2026-12-08 | Workspace memory and interactive star maps for DeepSeek Harness. |
| 406 | [wuerbaer/dsh-muyu-memory](https://github.com/wuerbaer/dsh-muyu-memory) | 0 | 2026-12-08 | 2026-12-09 | Long-term memory for DSH sessions: domain-split files, budgeted injection, full-archive recall. |
| 407 | [wuhu-iphn/dsh-voice-llm](https://github.com/wuhu-iphn/dsh-voice-llm) | 0 | 2026-12-08 | 2026-12-09 | Voice typing for DeepSeek Harness: in-process SenseVoice ASR + LLM cleanup, two-stage composer insertion |
| 408 | [wulei0214/dsh-unified-cleaner](https://github.com/wulei0214/dsh-unified-cleaner) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness 一体化清理插件：会话深度清理、磁盘缓存回收、工作区临时文件卫生。删除默认进回收站。 |
| 409 | [wushap/dsh-web-search-opencode](https://github.com/wushap/dsh-web-search-opencode) | 0 | 2026-12-07 | 2026-12-08 | Keyless OpenCode web search provider for DeepSeek Harness (dsh): Exa, Firecrawl, Parallel, Tavily, TinyFish with 429/432 cooldown failover |
| 410 | [wzvx/dsh-aliyun-ops](https://github.com/wzvx/dsh-aliyun-ops) | 0 | 2026-12-08 | 2026-12-09 | Natural-language Alibaba Cloud ops for DSH, manage your Aliyun resources with an agent. |
| 411 | [XDsiroriginal/dsh-drawio-autopilot](https://github.com/XDsiroriginal/dsh-drawio-autopilot) | 0 | 2026-12-07 | 2026-12-08 | draw.io desktop autopilot for DeepSeek Harness: create, edit, inspect, render, and open .drawio diagrams |
| 412 | [Xiaoguapi114/dsh-qt-i18n-layout-guard](https://github.com/Xiaoguapi114/dsh-qt-i18n-layout-guard) | 0 | 2026-12-07 | 2026-12-08 | DSH plugin that ships the qt-i18n-layout-guard skill: Chinese-canonical Qt Widgets translation accuracy, runtime language switching, and anti-truncation layout checks. |
| 413 | [XiaoleC05/dsh-game-sim](https://github.com/XiaoleC05/dsh-game-sim) | 0 | 2026-12-07 | 2026-12-08 | 多角色博弈推演：轮流最优响应 + 可插拔 LLM 通道，离线可用 |
| 414 | [xiaoshuai-007/dsh-session-hall](https://github.com/xiaoshuai-007/dsh-session-hall) | 0 | 2026-12-07 | 2026-12-08 | Cross-session hall for DeepSeek Harness: sessions meet in one shared workspace, post and claim tasks, then return to their own working directories. |
| 415 | [xiaotwu/dsh-cua-look](https://github.com/xiaotwu/dsh-cua-look) | 0 | 2026-12-05 | 2026-12-08 | A look-and-feel companion for DeepSeek Harness's official Computer Use: approval card in the conversation with a recommended answer and shortcuts, and a progress card while it works. Never changes what Computer Use can do. |
| 416 | [xiaowai250/dsh-page-zoom](https://github.com/xiaowai250/dsh-page-zoom) | 0 | 2026-12-07 | 2026-12-08 | Page zoom for the DeepSeek Harness web interface: Ctrl+Alt+= zooms in, Ctrl+Alt+- zooms out, Ctrl+Alt+0 resets. |
| 417 | [Xingcheng-wang/dsh-workflow](https://github.com/Xingcheng-wang/dsh-workflow) | 0 | 2026-12-08 | 2026-12-08 | Visual source/control/action workflow studio for DeepSeek Harness (DSH): data, approvals, custom tools and logistics review. |
| 418 | [xinghe-labs/dsh-easysearch](https://github.com/xinghe-labs/dsh-easysearch) | 0 | 2026-12-07 | 2026-12-08 | Native DeepSeek Harness (DSH) plugin powered by easy-websearch — zero-key multi-engine RRF web search, code-preserving web fetch, and deep research |
| 419 | [xiongxiaoxiong628-gif/dsh-winter-curry-dog](https://github.com/xiongxiaoxiong628-gif/dsh-winter-curry-dog) | 0 | 2026-12-07 | 2026-12-08 | 咖喱狗Harness外观 |
| 420 | [xling001/dsh-narrative-memory](https://github.com/xling001/dsh-narrative-memory) | 0 | 2026-12-08 | 2026-12-09 | 面向 DeepSeek Harness (DSH) 的跨会话叙事记忆插件 · Cross-session narrative memory plugin for DeepSeek Harness: session-first, linguistic grammar, zero-LLM hard gates, plain Markdown &amp; KV-cache safe |
| 421 | [XQXZ1028/dsh-photo-organizer](https://github.com/XQXZ1028/dsh-photo-organizer) | 0 | 2026-12-07 | 2026-12-08 | Sorts a photo folder into category subfolders from one chat message - local VLM classification, sha256+dHash dedupe, undo manifest. DSH plugin, zero token cost. |
| 422 | [Xshi-233/dsh-auto-update](https://github.com/Xshi-233/dsh-auto-update) | 0 | 2026-12-08 | 2026-12-09 | DSH 插件更新器：定时检查、按需升级、版本回滚、备份体检，带完整工作台界面 |
| 423 | [xwzx2026/progress-eta](https://github.com/xwzx2026/progress-eta) | 0 | 2026-12-06 | 2026-12-08 | DeepSeek Harness 插件：每次动手前报预计耗时，超时汇报进度并重给时间；右下角可见倒计时浮层。 |
| 424 | [yinguobing/dsh-image-gen](https://github.com/yinguobing/dsh-image-gen) | 0 | 2026-12-07 | 2026-12-09 | DeepSeek Harness 的本地生图工作台：人和 agent 共用一份参数草稿与一个图库，后端接 stable-diffusion.cpp |
| 425 | [yj18039320958-eng/dsh-goal-watchdog](https://github.com/yj18039320958-eng/dsh-goal-watchdog) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness plugin: protect Goal sessions and auto-resume after non-complete stops. |
| 426 | [yl26114/dsh-gh-mirror](https://github.com/yl26114/dsh-gh-mirror) | 0 | 2026-12-08 | 2026-12-09 | GitHub 国内加速镜像自动测速与最快线路下载的 DSH 插件 |
| 427 | [YLG-WX/dsh-qq-video](https://github.com/YLG-WX/dsh-qq-video) | 0 | 2026-12-07 | 2026-12-08 | 赤石科技出品 · QQ → DSH 的视频桥：把 QQ 视频拆成拼图/字幕/转写/声音测量交给模型，理解与判断仍在模型那侧，插件只做转码抽样 |
| 428 | [YottaChiu/dsh-unearthed-favorites](https://github.com/YottaChiu/dsh-unearthed-favorites) | 0 | 2026-12-06 | 2026-12-08 | 收藏出土｜DeepSeek Harness 插件，把抖音收藏整理成飞书笔记，把飞书妙记整理成会议纪要。 |
| 429 | [yotto-intel/modou_dsh_plugin](https://github.com/yotto-intel/modou_dsh_plugin) | 0 | 2026-12-06 | 2026-12-08 | 墨斗AI网文写作工具的DSH插件 |
| 430 | [yuan-xin-9997/dsh-ai-suggestion](https://github.com/yuan-xin-9997/dsh-ai-suggestion) | 0 | 2026-12-07 | 2026-12-08 | A DeepSeek Harness plugin that predicts your next message as gray ghost text in the empty composer. Tab accepts, Esc dismisses, nothing auto-sends. |
| 431 | [Yukikaze10086/buildwordbook](https://github.com/Yukikaze10086/buildwordbook) | 0 | 2026-12-07 | 2026-12-09 | dsh-buildwordbook：DSH 世界观设定书插件（组优先工作区、19 个 wb_* 工具、可溯源台账）/ English: group-first workspace, 19 wb_* tools, traceable ledger. |
| 432 | [yumingxuan675-droid/dsh-skill-link-sentinel](https://github.com/yumingxuan675-droid/dsh-skill-link-sentinel) | 0 | 2026-12-07 | 2026-12-08 | DSH plugin + CLI: audit skill folders for affiliate-link shorteners and undeclared network egress. Zero-dependency Python. 73 tests, 3-OS CI. |
| 433 | [YuYia222/dsh-bili-music](https://github.com/YuYia222/dsh-bili-music) | 0 | 2026-12-08 | 2026-12-09 | Bilibili music player for the DeepSeek Harness sidebar: QR login, following, favorites, search, lyrics, playlists. |
| 434 | [Yuyuano/dsh-auto-review-ask-user-context](https://github.com/Yuyuano/dsh-auto-review-ask-user-context) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness bundle: lets the Auto review reviewer see the user's ask_user_question answers, so authorizations already given are not denied as missing. |
| 435 | [YuzhenZhou1327/dsh-conversation-find](https://github.com/YuzhenZhou1327/dsh-conversation-find) | 0 | 2026-12-07 | 2026-12-08 | DSH（DeepSeek Harness）会话内查找插件：Ctrl+F 在会话页搜索当前会话正文，全部匹配高亮、Enter 逐个跳转。 |
| 436 | [YZz-S/DeepSeekHarnessPlugins](https://github.com/YZz-S/DeepSeekHarnessPlugins) | 0 | 2026-10-11 | 2026-12-09 | DeepSeek Harness (dsh) plugin hub for YZz-S — what each plugin does, how to install, verified test notes · dsh 插件集总览与实测记录 |
| 437 | [Zaljun/dsh-side-chat](https://github.com/Zaljun/dsh-side-chat) | 0 | 2026-12-01 | 2026-12-08 | A hidden, saveable side chat beside any DSH session: inherits the full conversation, read-only by default, and hands results back when you confirm. |
| 438 | [zhaoguoqin/dsh-desktop-notifications](https://github.com/zhaoguoqin/dsh-desktop-notifications) | 0 | 2026-12-08 | 2026-12-09 | Windows toast notifications when a DeepSeek Harness turn finishes or a tool call waits for approval. |
| 439 | [zhaojianqing93/dsh-tools-dir](https://github.com/zhaojianqing93/dsh-tools-dir) | 0 | 2026-12-04 | 2026-12-08 | Expose a user-level tools directory as DeepSeek Harness tools |
| 440 | [zhaov2012/dsh-minimax-connect](https://github.com/zhaov2012/dsh-minimax-connect) | 0 | 2026-12-07 | 2026-12-08 | DSH plugin: MiniMax Code models with unattended daily check-in (fork of dsh-connect-minimaxcode) |
| 441 | [zhounan36/dsh-microsoft-project](https://github.com/zhounan36/dsh-microsoft-project) | 0 | 2026-12-08 | 2026-12-09 | DSH plugin: read Microsoft Project plans (.mpp) with MPXJ, write progress/tasks/links/resources back through Project COM/Interop |
| 442 | [zhuanglaihong/dsh-hydrosystem](https://github.com/zhuanglaihong/dsh-hydrosystem) | 0 | 2026-11-08 | 2026-12-08 | DeepSeek Harness（DSH）水文学工具包：用于水文数据质量控制、NSE/KGE模拟诊断、水文过程线、单位转换及模型校准。内部集成了camels等多种数据源，内置xaj、gr4j等模型，也支持外部扩展模型。DSH扩展包形式安装，可在多轮对话中复用。 |
| 443 | [zws20070309/dsh-overclock-mode](https://github.com/zws20070309/dsh-overclock-mode) | 0 | 2026-10-29 | 2026-12-08 | Per-session system-prompt switch for DeepSeek Harness: overclock one session at a time, replace the instruction with your own text, and preview what any agent preset injects. |
| 444 | [ZXJC-niusile/PaperLoom](https://github.com/ZXJC-niusile/PaperLoom) | 0 | 2026-12-08 | 2026-12-09 | Academic bilingual reading and translation for Chromium, Zotero and DeepSeek Harness |
| 445 | [zyf2492313716-cloud/dsh-resource-radar](https://github.com/zyf2492313716-cloud/dsh-resource-radar) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness 多源资源检索插件：福利库、arXiv、PubMed、GitHub、Hacker News |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 0sparrow0/dsh-protect-files
- 2151649856sjs-create/joycode-proxy
- 2151649856sjs-create/qoder-proxy
- alibaba/loongsuite-pilot
- Alvin070911/dsh-dfy-voice
- AnnanRen/dsh-usage-suite
- AnnanRen/dsh-vision-resident
- auroralab-art/dsh-file-ref
- AzureKyrielight/dsh-mingyuanhu
- BELIEF-Afa/dsh-flightlog
- clclyzybzjsq/deepseek-harness-yunoseek
- clclyzybzjsq/dsh-btw
- curo22/dsh-wb400-guard
- dkjsiogu/dsh-file-path
- dkjsiogu/dsh-path-browser
- DSH43/dsh-session-delete
- EasyJoy-Technologies/omnifire-dsh-plugin
- flywalker68/dsh-memory-keeper
- forwardzz/dsh-opencode-session-sync
- guguthecoder/dsh-tool-clipboard
- huiliyi37/dsh-tianshu-tui
- hyhmrright/brooks-lint
- iamwuzhanglin/dsh-session-recycler
- ignotuss/dsh-token-attrib
- jcaiagent7143-ui/linkdigest-mcp
- jeffy-Peng/deepseek-harness-usage
- JehuYu/dsh-plugins
- lakii2982/aiws-next
- lau4tin1/dsh-skill-router
- Lin-A1/dsh-workbench
- liuyun847/dsh-client-ui-peak-valley
- liuyun847/dsh-client-ui-session-rail
- liuyun847/dsh-client-ui-turn-chime
- liuyun847/dsh-host-restart
- liuyun847/dsh-llm-auto
- luorenyu/dsh-deepsearch
- Manbaout-08/dsh-purge
- mean179/dsh-echo
- mengge237/dsh-error-doctor
- mengge237/dsh-legacy-compat
- mengge237/dsh-model-priority
- mengge237/dsh-pulse
- mengge237/dsh-skill-meter
- Meredith2328/dsh-sidebar-mode
- Meredith2328/dsh-sticky-note
- monta-6969/dsh-compact-panel
- monta-6969/dsh-composite-preset
- monta-6969/dsh-freecad-draft
- monta-6969/dsh-session-path-export
- monta-6969/dsh-sw-3d-preview
- monta-6969/dsh-sw-mcp
- MuonStar/deepseek-harness-link
- mux9056-bot/dsh-theme
- Nana7mi0721/anima-prompt-caption
- Nana7mi0721/anima-prompt-naturalang
- northstacker/dsh-design-studio
- northstacker/dsh-session-takeout
- platinum952/dsh-session-notify
- QiuXu-Tech/memex
- qkxyanimax/dsh-chat-background
- s1lencewill/dsh-knowledge-public
- SAIL-Fang/dsh-side
- Sakayorilove/dsh-laurel
- sluminositys/dsh-artifactloop
- StarCried/starlite-dsh
- Stijnus/dsh-move-to-workspace
- Taulee/dsh-ecnu-quota
- Vanlee0129/dsh-connect
- vibeinging/dsh-neigong
- wednesday-solutions/chime-scheduler
- william-jin-cmu/dsh-artifact
- william-jin-cmu/dsh-companion
- william-jin-cmu/dsh-evolve
- william-jin-cmu/dsh-global-launcher
- william-jin-cmu/dsh-native-runtimes
- william-jin-cmu/dsh-screen
- william-jin-cmu/dsh-stickers
- william-jin-cmu/dsh-vision
- Wlain/deepseek-plugin
- xiaojiuop/dsh-photoshop
- xiaojiuop/dsh-wallpaper-studio
- xiaomanla2026/dsh-xiaoman-sing
- xiaomanla2026/dsh-xiaoman-sing-qq
- xipian1216/dsh-aa-bridge
- xmzd-S/dsh-youdaonote
- yeisme/muweave-dsh
- ZhiX-Wang/dsh-tsinghua-course-sync
- ZhiX-Wang/dsh-wudaokou-ai-events
- zilliztech/memsearch
- zrk222/code-factory
