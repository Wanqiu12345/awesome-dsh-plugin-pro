# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-09**
- 快照日期 / Snapshot date: **2026-12-09 (UTC)**
- 待审核 / Pending: **193**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **45**
- 改名/身份待复核 / Renames pending review: **20**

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
## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `2151649856sjs-create/joycode-proxy` → `jin-shuo/joycode-proxy` — owner changed — transfer needs review
- `2151649856sjs-create/qoder-proxy` → `jin-shuo/qoder-proxy` — owner changed — transfer needs review
- `dkjsiogu/dsh-file-path` → `dkjsiogu-lab/dsh-file-path` — owner changed — transfer needs review
- `dkjsiogu/dsh-path-browser` → `dkjsiogu-lab/dsh-path-browser` — owner changed — transfer needs review
- `huiliyi37/dsh-tianshu-tui` → `Primordial-Order/dsh-tianshu-tui` — owner changed — transfer needs review
- `Manbaout-08/dsh-purge` → `Jackson-118/dsh-purge` — owner changed — transfer needs review
- `mux9056-bot/dsh-theme` → `xiabanxueai/dsh-theme` — owner changed — transfer needs review
- `william-jin-cmu/dsh-artifact` → `williamjinq/dsh-artifact` — owner changed — transfer needs review
- `william-jin-cmu/dsh-companion` → `williamjinq/dsh-companion` — owner changed — transfer needs review
- `william-jin-cmu/dsh-evolve` → `williamjinq/dsh-evolve` — owner changed — transfer needs review
- `william-jin-cmu/dsh-global-launcher` → `williamjinq/dsh-global-launcher` — owner changed — transfer needs review
- `william-jin-cmu/dsh-native-runtimes` → `williamjinq/dsh-native-runtimes` — owner changed — transfer needs review
- `william-jin-cmu/dsh-screen` → `williamjinq/dsh-screen` — owner changed — transfer needs review
- `william-jin-cmu/dsh-stickers` → `williamjinq/dsh-stickers` — owner changed — transfer needs review
- `william-jin-cmu/dsh-vision` → `williamjinq/dsh-vision` — owner changed — transfer needs review
- `edsml-jz2321/quotemem` → `QuoteMem/QuoteMem` — owner changed — transfer needs review
- `william-jin-cmu/cetus` → `williamjinq/cetus` — owner changed — transfer needs review
- `Mvyvn/dsh-desktop-notify` → `YunAxis/dsh-desktop-notify` — owner changed — transfer needs review
- `qianyu0620/Privacy-Compliance-Checker` → `qianyu0620/Privacy-Policy-Checker` — rename detected, but no stored reference found — check manually
- `Smazinge/dsh-baidu-backup` — identity change: repository id 1478648973 → 1487898306 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [regrevia/Oxrail](https://github.com/regrevia/Oxrail) | 87 | 2026-09-04 | 2026-12-09 | Strong agent. Short leash |
| 2 | [zaki-zeyi/dsh-follow](https://github.com/zaki-zeyi/dsh-follow) | 6 | 2026-11-02 | 2026-12-09 | 你关注的，才是重要的！一句话设定主题，每日追踪全网动态。微信飞书自动推送，结构化沉淀情报库。 |
| 3 | [zhiyuanvision-lang/BothPage](https://github.com/zhiyuanvision-lang/BothPage) | 5 | 2026-12-03 | 2026-12-09 | Local Markdown + Git notes co-maintained by devs, ML researchers &amp; AI agents right in your IDE. |
| 4 | [zhiyuanvision-lang/KeepFix](https://github.com/zhiyuanvision-lang/KeepFix) | 5 | 2026-12-04 | 2026-12-09 | AI refactor &amp; bugfix regression guard: coding agents routinely delete odd-looking edge-case fixes during refactors. KeepFix mines Git bugfixes, warns agents before edits, and flags broken guards inline in your IDE—100% locally. |
| 5 | [zhiyuanvision-lang/WarmPass](https://github.com/zhiyuanvision-lang/WarmPass) | 5 | 2026-12-04 | 2026-12-09 | AI Context &amp; Session Memory · WarmPass (AI 上下文与对话记忆同步) — Skip cold starts and 100k-token chat pastes across Cursor, Claude Code, Codex, VS Code, DeepSeek Harness &amp; Antigravity via &lt;1,500-token local capsules. |
| 6 | [zhiyuanvision-lang/WireDag](https://github.com/zhiyuanvision-lang/WireDag) | 4 | 2026-12-04 | 2026-12-09 | Visual modular workflow &amp; polyglot DAG for coding agents: skip fragile glue scripts and full reruns. Wire SQL, Python, C++, Rust, Go &amp; Shell modules with 0.0s Arrow caching, 1s A/B replay, and contract/leakage checks—100% locally. |
| 7 | [Shijx1024/dsh-drama-player](https://github.com/Shijx1024/dsh-drama-player) | 3 | 2026-11-29 | 2026-12-09 | Hongguo short dramas in the DeepSeek Harness sidebar · DSH 会话右侧栏红果短剧播放器 |
| 8 | [ttianyu2/dsh-skill-router](https://github.com/ttianyu2/dsh-skill-router) | 3 | 2026-09-14 | 2026-12-09 | An automatic skill router for deepseek harness |
| 9 | [YZz-S/dsh-billing-balance](https://github.com/YZz-S/dsh-billing-balance) | 3 | 2026-08-15 | 2026-12-09 | DeepSeek Harness (dsh) 余额与套餐额度插件：Web GUI 三处显示 DeepSeek API 余额、火山方舟 Coding/Agent Plan、OpenCode Go、CommandCode 的 5h/周/月额度与重置倒计时。 |
| 10 | [Bowen-tagsys/dsh-research-kit](https://github.com/Bowen-tagsys/dsh-research-kit) | 2 | 2026-12-07 | 2026-12-09 | Sanitized DeepSeek Harness (DSH) research &amp; engineering workflow kit, persona rules loop, skills, and plugins |
| 11 | [LLL-lyh0/dsh-continue-guard](https://github.com/LLL-lyh0/dsh-continue-guard) | 2 | 2026-10-27 | 2026-12-09 | DeepSeek Harness (dsh) plugin: one-click continue for interrupted sessions, one-click handoff into a fresh session in the same workspace, and adaptive work snapshots committed to git with model-written messages. |
| 12 | [MCviseron/dsh-stm32-toolchain](https://github.com/MCviseron/dsh-stm32-toolchain) | 2 | 2026-10-23 | 2026-12-09 | dsh端的stm32一键配置总管 |
| 13 | [OriginInsturment/dsh-mod-studio](https://github.com/OriginInsturment/dsh-mod-studio) | 2 | 2026-12-08 | 2026-12-09 | Slay the Spire 2 Creation Studio for DeepSeek Harness: card and content libraries, game-style previews, and explicit code sync. |
| 14 | [thomas-yanxin/FateBridge](https://github.com/thomas-yanxin/FateBridge) | 2 | 2026-02-05 | 2026-12-09 | 面向 Agent 应用的确定性术数、占星与心理测量计算引擎。 |
| 15 | [0-OsealO-0/dsh-deck-studio](https://github.com/0-OsealO-0/dsh-deck-studio) | 1 | 2026-11-21 | 2026-12-09 | DSH deck studio：页面契约驱动的 PPT 流水线 —— page_plan.json 按 10 个原型 / 7 套主题生成 SVG 页，单文件编辑器改字回写，再导出原生文本框、带中文字体修复的可编辑 PPTX。 |
| 16 | [3n-after/dsh-plugin-option-wheel-sidebar](https://github.com/3n-after/dsh-plugin-option-wheel-sidebar) | 1 | 2026-12-08 | 2026-12-09 | dsh wheel option |
| 17 | [Ainxin-1/dsh-local-models](https://github.com/Ainxin-1/dsh-local-models) | 1 | 2026-12-08 | 2026-12-09 | Run local GGUF models inside DeepSeek Harness — add, preview, start, and use them from the model picker. |
| 18 | [alkalik/dsh-api-autofix](https://github.com/alkalik/dsh-api-autofix) | 1 | 2026-12-07 | 2026-12-09 | DeepSeek Harness (DSH) 中转 API 兼容体检与报错自动修复插件：L1–L4 能力探测、接入前置纠错、运行时 400/422 无感降级与全链路热同步 |
| 19 | [AronRolstonAlex/dsh-iamtheboss](https://github.com/AronRolstonAlex/dsh-iamtheboss) | 1 | 2026-12-08 | 2026-12-09 | 我就是老板 (Iamtheboss) — Codex DOT mode × AGY Orch mode four-tier orchestration &amp; dynamic multi-provider routing plugin for DeepSeek Harness |
| 20 | [cell-xy/dsh-milvus-cn-improve](https://github.com/cell-xy/dsh-milvus-cn-improve) | 1 | 2026-12-08 | 2026-12-09 | Milvus for DSH 中文本地化分支：修复会话绑定缺陷、支持国内向量模型（百炼/智谱/硅基流动/Ollama）、中文界面 + 对话内知识库引用 |
| 21 | [chinjason101-lang/zhiyin-time-to-think](https://github.com/chinjason101-lang/zhiyin-time-to-think) | 1 | 2026-12-08 | 2026-12-09 | 知音 · Time to Think — An audio-first AI assistant for understanding videos, podcasts, lectures, and conversations. Take back your time. |
| 22 | [DDNdles/dsh-usage](https://github.com/DDNdles/dsh-usage) | 1 | 2026-12-08 | 2026-12-09 | Local-first DeepSeek Harness token usage, live upstream pricing, and TPS/TTFT analytics sidebar for DeepSeek Harness |
| 23 | [ddwcnm7891-collab/plugscan](https://github.com/ddwcnm7891-collab/plugscan) | 1 | 2026-12-08 | 2026-12-09 | Not an antivirus: give an ordinary user a clean / review / suspicious / critical verdict on whether an AI plugin, npm package or skill pack stays out of bounds. |
| 24 | [hutiy001/dsh-skill-novel-scraper](https://github.com/hutiy001/dsh-skill-novel-scraper) | 1 | 2026-12-08 | 2026-12-09 | DSH 插件：小说抓取器技能。只给书名或目录页 URL 就能联网找源、比选站点、逐章抓取并剥离广告，合并为单个 UTF-8 TXT。 |
| 25 | [jietouxiu5/dsh-linkage-guard](https://github.com/jietouxiu5/dsh-linkage-guard) | 1 | 2026-12-03 | 2026-12-09 | Runtime-enforced change impact checklist for DeepSeek Harness: after a file change, the agent must walk a configurable checklist and settle it with evidence before the turn can close. |
| 26 | [KarIMarx/dsh_injector](https://github.com/KarIMarx/dsh_injector) | 1 | 2026-12-08 | 2026-12-09 | 提示词注入插件，在每次对话发给模型之前，往 System Prompt 里插入你自己的文本，保存后下一轮立即生效。 |
| 27 | [masterwsws/dsh-memory-constraint](https://github.com/masterwsws/dsh-memory-constraint) | 1 | 2026-12-08 | 2026-12-09 | DSH sidebar panel: edit global &amp; per-workspace AGENTS.md, bind long-term memories to sessions and inject them per conversation. Windows / macOS / Linux. |
| 28 | [MuonStar/dsh-link](https://github.com/MuonStar/dsh-link) | 1 | 2026-12-06 | 2026-12-09 | 自建中继 + Web 远控：在外面用手机连自己电脑上的 DSH（个人自用，AI 编写） |
| 29 | [myu28599-source/dsh-evolve-ultimate](https://github.com/myu28599-source/dsh-evolve-ultimate) | 1 | 2026-11-27 | 2026-12-09 | 🧬 dsh-evolve-ultimate：DeepSeek Harness 的跨会话记忆 + 技能自沉淀 DSH 插件。0-token 检索、分级审批、审计回滚、45 分钟兜底调度，全部本地 SQLite，零遥测。MIT |
| 30 | [myu28599-source/prompt-whale](https://github.com/myu28599-source/prompt-whale) | 1 | 2026-11-06 | 2026-12-09 | 🐳 小鲸鱼提示词助手 prompt-whale：DeepSeek Harness 插件，一键把 DSH 输入框未发送的草稿润色成高质量提示词；Agnes 免费注册填一把 Key 即用；附插件市场推荐与真实出图 Benchmarks |
| 31 | [nirvana9797/dsh-service-panel](https://github.com/nirvana9797/dsh-service-panel) | 1 | 2026-12-03 | 2026-12-09 | DeepSeek Harness Web 服务控制面板：一键重启/关闭、更新检查、诊断、回滚与定时重启 \| Service control panel for the DeepSeek Harness Web UI: restart/stop, update checks, diagnostics, rollback and scheduled restarts |
| 32 | [Nu11P0interExcepti0n/dsh-screenshot](https://github.com/Nu11P0interExcepti0n/dsh-screenshot) | 1 | 2026-12-08 | 2026-12-09 | DeepSeek Harness 截图插件：在输入框里直接截图、标注、打码并发送 · Screenshot &amp; annotate plugin for DeepSeek Harness (macOS) |
| 33 | [panjingyang7-cmd/jd-agent](https://github.com/panjingyang7-cmd/jd-agent) | 1 | 2026-12-08 | 2026-12-09 | Resume-grounded recruiter greetings for BOSS Zhipin. Chrome/Edge extension + DSH plugin. Bring your own LLM. |
| 34 | [Phoeky/dsh-cot-translation-custom](https://github.com/Phoeky/dsh-cot-translation-custom) | 1 | 2026-12-08 | 2026-12-09 | DeepSeek Harness plugin: translate expanded reasoning using any configured LLM provider/model, plus Bing and Google fallback. |
| 35 | [Prime-Y01/coord-bus](https://github.com/Prime-Y01/coord-bus) | 1 | 2026-12-07 | 2026-12-09 | DSH 多会话协调插件：会话之间派任务、留回执、交接角色，旧会话可降级为顾问。 |
| 36 | [sysusicily/dsh-skill-mcp-hub](https://github.com/sysusicily/dsh-skill-mcp-hub) | 1 | 2026-12-06 | 2026-12-09 | deepseek-harness的mcp和skill管理 |
| 37 | [tachi-sheri/dsh-claude-preset-memory](https://github.com/tachi-sheri/dsh-claude-preset-memory) | 1 | 2026-12-08 | 2026-12-09 | Claude Code preset + auto memory for DeepSeek Harness: a MEMORY.md index auto-injected at session start, topic files read on demand, and a review pass — bundled with the Claude Code agent preset (vendored from dsh-claude-preset v1.0.3). |
| 38 | [whick315/mode-advisor](https://github.com/whick315/mode-advisor) | 1 | 2026-12-08 | 2026-12-09 | 发送前先算一卦：这活儿到底该用标准、PTC、极简还是创造模式？侧栏一面板，输入框一行提示，纯本地判断不联网。 |
| 39 | [xhb1030/dsh-polisher-retouch](https://github.com/xhb1030/dsh-polisher-retouch) | 1 | 2026-12-08 | 2026-12-09 | DeepSeek Harness 插件：输入框一键把草稿整理成结构化提示词模板，纯本地、零 token / One-click local prompt restructuring plugin for DeepSeek Harness, zero token cost |
| 40 | [xiyoungplus/dsh-auris-oculi](https://github.com/xiyoungplus/dsh-auris-oculi) | 1 | 2026-11-27 | 2026-12-09 | Local audio/video/image analysis for DSH: transcription with per-sentence anchors, prosody metrics, speaker labeling, image recognition. On-device inference. |
| 41 | [yekai1024/dsh-plugin-tabs](https://github.com/yekai1024/dsh-plugin-tabs) | 1 | 2026-12-08 | 2026-12-09 | Custom plugin groups as tabs for the DeepSeek Harness plugin manager. |
| 42 | [yloong0116-png/dsh-constellation-picker](https://github.com/yloong0116-png/dsh-constellation-picker) | 1 | 2026-11-22 | 2026-12-09 | A model picker for DeepSeek Harness: a multi-vendor capability matrix. One card per model even when a gateway serves it over several channels, with reasoning depth and billing rates in the bubble. |
| 43 | [YuLaiZ/dsh-quip](https://github.com/YuLaiZ/dsh-quip) | 1 | 2026-11-24 | 2026-12-09 | 正经写代码太枯燥？给 DeepSeek Harness 请条大肥鱼当「后台嘴替」，多风格可定制、绝不偷吃主上下文。\| Invite Whale-chan to your DeepSeek Harness replies as a backstage inner voice—multiple personas, zero main-context nibbling. |
| 44 | [YZz-S/dsh-exit-guard](https://github.com/YZz-S/dsh-exit-guard) | 1 | 2026-12-08 | 2026-12-09 | DeepSeek Harness (dsh) 退出/重启插件：侧栏退出按钮先检查对话、子智能体、后台任务与团队任务是否在跑，空闲才优雅关停；忙时逐项列出，可选强制退出或重启。 |
| 45 | [YZz-S/dsh-perf-monitor](https://github.com/YZz-S/dsh-perf-monitor) | 1 | 2026-12-08 | 2026-12-09 | 实时显示 DeepSeek Harness 宿主进程的 CPU / 内存 / JS 堆 / 事件循环延迟：输入框下方读数行 + 可展开明细与迷你曲线。 |
| 46 | [ZERO4OREZ/dsh-CtrlF-CmdF](https://github.com/ZERO4OREZ/dsh-CtrlF-CmdF) | 1 | 2026-12-07 | 2026-12-09 | Minimal ⌘F find-in-conversation plugin for DeepSeek Harness (DSH): whole-session search, history jump, recent queries. MIT licensed. |
| 47 | [Zmang-Tech/dsh-gitlab-flow](https://github.com/Zmang-Tech/dsh-gitlab-flow) | 1 | 2026-12-03 | 2026-12-09 | DeepSeek Harness bundle: a GitLab sidebar board and a full delivery workflow — local sandbox smoke test → commit/push → merge request → CI functional/full tests → build artifact → automatic merge — plus the model-facing \`gitlab_flow\` tool. |
| 48 | [Zmang-Tech/dsh-pdu-controller](https://github.com/Zmang-Tech/dsh-pdu-controller) | 1 | 2026-12-03 | 2026-12-09 | PDU smart power plugin for DeepSeek Harness (DSH): sign in to a Terpress/DPDU unit, read live voltage, current and power, and switch each outlet on, off or reboot from the sidebar or the pdu_power tool. · PDU 智能电源面板与控制工具 |
| 49 | [Zmang-Tech/dsh-ssh-server](https://github.com/Zmang-Tech/dsh-ssh-server) | 1 | 2026-12-08 | 2026-12-09 | SSH remote host manager plugin for DeepSeek Harness (DSH): saved hosts, a sidebar file browser, editor and terminal, and an ssh_server tool the agent uses to operate remote files in chat. · SSH 远程主机管理与文件编辑 |
| 50 | [Zmang-Tech/dsh-video-analyzer](https://github.com/Zmang-Tech/dsh-video-analyzer) | 1 | 2026-12-07 | 2026-12-09 | Video analysis workspace plugin for DeepSeek Harness (DSH): import a file or URL, normalize to a frame-preserving H.264 proxy, step through frames and ask the AI about a frame or a range. · 视频逐帧分析与 AI 提问 |
| 51 | [18477514055/dsh-opencode-pool](https://github.com/18477514055/dsh-opencode-pool) | 0 | 2026-12-08 | 2026-12-09 | Aggregate multiple opencode Go accounts into one DSH provider: ordered failover (not a pool), quota probing, usage panel, per-conversation pinning. 把多个 opencode 账号聚合成一个 DSH provider：严格有序切换、额度探测、用量面板、按对话钉号 |
| 52 | [7icence1Z/dsh-context-classification](https://github.com/7icence1Z/dsh-context-classification) | 0 | 2026-12-08 | 2026-12-09 | Typed context lanes for DeepSeek Harness: oversized tool output becomes an index card, the verbatim original stays on disk and comes back on demand through context_recall. |
| 53 | [939733580/dsh-skill-library](https://github.com/939733580/dsh-skill-library) | 0 | 2026-12-08 | 2026-12-09 | 技能库管理台：分组搜索、编辑内容、开关调用权限、文件/ZIP/Git 导入、删除进回收站可恢复，输入框 @ 直接唤起技能。 |
| 54 | [AivoraLab/aivora-harness](https://github.com/AivoraLab/aivora-harness) | 0 | 2026-11-16 | 2026-12-09 | Decision engine for DeepSeek Harness: typed Jev service (aivoraJev) + cerebellum virtual model on llm/stream. Pure JS, no dependencies, shadow-first enforcement. |
| 55 | [akopichin/dsh-afm](https://github.com/akopichin/dsh-afm) | 0 | 2026-12-08 | 2026-12-09 | Deepseek Harness Plugin to make reliable processes and use ready one from library. |
| 56 | [Alaraby527/dsh-plan-board](https://github.com/Alaraby527/dsh-plan-board) | 0 | 2026-12-08 | 2026-12-09 | Plan board for DeepSeek Harness: stages as a vertical flow graph, live tasks pinned under the current stage, user edits flow back to the agent. |
| 57 | [alexbigdic/dsh-memo-kit](https://github.com/alexbigdic/dsh-memo-kit) | 0 | 2026-12-08 | 2026-12-09 | Memo list and due-reminder popups for DeepSeek Harness: chat-captured memos, a sidebar manager, and popups when a reminder is due. |
| 58 | [Alvin070911/dsh-voice-studio](https://github.com/Alvin070911/dsh-voice-studio) | 0 | 2026-12-06 | 2026-12-09 | A multi-provider voice toolkit for DeepSeek Harness: local TTS, voice conversion, covers, remote HTTP voice services, background jobs and a small UI. |
| 59 | [andykwokatgithub/dsh-drawio-mcp](https://github.com/andykwokatgithub/dsh-drawio-mcp) | 0 | 2026-12-08 | 2026-12-09 | draw.io diagrams for DSH: the official @drawio/mcp tool server, with conversation cards, a turn-tail panel and a sidebar .drawio preview |
| 60 | [Artenx/dsh-queue-pro](https://github.com/Artenx/dsh-queue-pro) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness plugin: start a queued message as a background subagent lane, on the current branch when safe or on its own branch when it would conflict |
| 61 | [awhg23/dsh-download-meter](https://github.com/awhg23/dsh-download-meter) | 0 | 2026-12-08 | 2026-12-09 | Claude-style download progress bar for the DeepSeek Harness chat flow — real byte progress above the thinking row. |
| 62 | [ba1ying2/dsh-billing-center](https://github.com/ba1ying2/dsh-billing-center) | 0 | 2026-12-08 | 2026-12-09 | DSH billing center: balance, per-conversation spend, one-step top-up (official QR) and a peak-hour switch — title-bar pill, status bar and a detail panel. |
| 63 | [bearjew77-design/dsh-plugin-paste-path](https://github.com/bearjew77-design/dsh-plugin-paste-path) | 0 | 2026-12-08 | 2026-12-09 | Paste a local file into the DSH composer to insert its absolute path instead of uploading it as an attachment. |
| 64 | [believe3071/dsh-go-quick-switches](https://github.com/believe3071/dsh-go-quick-switches) | 0 | 2026-12-08 | 2026-12-09 | DSH Go 原生插件：一个面板快速开关所有插件，与「设置 → 插件」双向同步 |
| 65 | [bigu23/turn-chime-mac](https://github.com/bigu23/turn-chime-mac) | 0 | 2026-12-08 | 2026-12-09 | 完成任务提示音：DeepSeek Harness 每轮对话结束时在 Mac 上播放提示音，音效/音量/间隔均可在插件设置里修改。 |
| 66 | [BiliBiliACEGE/dsh-onebox](https://github.com/BiliBiliACEGE/dsh-onebox) | 0 | 2026-12-08 | 2026-12-09 | One DeepSeek Harness plugin, five enhancements, one switch each: workspace directory switcher, open-with &amp; send-to, session recycle bin, task cost estimate, and MCP server manager. |
| 67 | [brighticy-williams/dsh-persona-circle](https://github.com/brighticy-williams/dsh-persona-circle) | 0 | 2026-12-07 | 2026-12-09 | Persona circle for DeepSeek Harness: every session gets a card with persona and capabilities, chats or delegates work to peers, keeps impressions, spawns clones, and ships a web panel. 人设圈：让 DSH 的对话框互相认识、闲聊、派活。 |
| 68 | [BunnyLutts/dsh-literature-workbench](https://github.com/BunnyLutts/dsh-literature-workbench) | 0 | 2026-12-08 | 2026-12-09 | Obsidian-backed literature workbench for DeepSeek Harness (DSH) |
| 69 | [cc4846/dsh-gerrit-review](https://github.com/cc4846/dsh-gerrit-review) | 0 | 2026-12-07 | 2026-12-09 | 在会话侧栏集中跟踪 Gerrit 变更：检查状态、评审意见与代码差异，勾选要改的意见交给智能体，改完直接标记已解决。Track Gerrit changes in the session sidebar: checks, comments, diff, hand-off, resolve. |
| 70 | [CHEM-Dylan/agent-chemdraw](https://github.com/CHEM-Dylan/agent-chemdraw) | 0 | 2026-12-08 | 2026-12-09 | DSH 化学画板插件：在对话侧集成 Ketcher，支持 SMILES/图片上传、模型打开画板绘制并回读结构、RDKit 3D 分子生成、大分子绘制模式与中英文界面切换。基于 Ketcher（Apache 3.21.0）与 RDKit（BSD-3-Clause），保留第三方版权与修改声明。 |
| 71 | [chixiaoming-123/dsh-plugin-finder](https://github.com/chixiaoming-123/dsh-plugin-finder) | 0 | 2026-12-07 | 2026-12-09 | DSH 插件查找器，dsh-plugin-finder, DeepSeek Harness,查找插件的插件，支持多索引检索、时间、评分、多方式匹配排序、双语搜索 |
| 72 | [chnanxu/dsh-theme-ink-light](https://github.com/chnanxu/dsh-theme-ink-light) | 0 | 2026-12-07 | 2026-12-09 | 四时 Siji：DeepSeek Harness Web 四季主题，提供自动换季、明暗配色、WebGPU 天气与磨砂玻璃输入框。 |
| 73 | [CN751/dsh-dafeiyu-pet](https://github.com/CN751/dsh-dafeiyu-pet) | 0 | 2026-12-08 | 2026-12-09 | Control a DaFeiYu Live2D desktop pet from DeepSeek Harness (bring your own runtime; no assets bundled). |
| 74 | [CN751/dsh-dafeiyu-voice](https://github.com/CN751/dsh-dafeiyu-voice) | 0 | 2026-12-08 | 2026-12-09 | Speak through a local Japanese TTS service from DeepSeek Harness (code only, no assets). |
| 75 | [crychic-Mortis/dsh-session-delete](https://github.com/crychic-Mortis/dsh-session-delete) | 0 | 2026-12-08 | 2026-12-09 | DSH 插件：在侧栏会话行的「...」菜单中加入「删除对话」，永久删除会话日志、投影缓存与该对话写入的记忆条目。 |
| 76 | [CuillaUI/dsh-workspace-change](https://github.com/CuillaUI/dsh-workspace-change) | 0 | 2026-12-07 | 2026-12-09 | DSH workspace plugin: activity-based auto-sorting, per-workspace session defaults, right-click menu shortcut |
| 77 | [DHX1123/dsh-knowledge-base](https://github.com/DHX1123/dsh-knowledge-base) | 0 | 2026-12-08 | 2026-12-09 | 知识库：侧边栏入口打开可拖动的知识库窗口，多级分类整理笔记、中文友好的模糊搜索定位、知识图谱关联，并直接调用 DSH 的 AI 对话辅助写入与问答。 A draggable knowledge-base window for dsh: multi-level categories, CJK-friendly fuzzy search with hit locations, a note graph, and AI-assisted writing and Q&amp;A. |
| 78 | [endearqb/AutoWaterSimu-lite](https://github.com/endearqb/AutoWaterSimu-lite) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness 水处理建模插件，内置可编辑的 UDM 开环 BSM1 示例和 NumPy/SciPy CPU 求解器。 |
| 79 | [Ethan-nnn/dsh-computer-use](https://github.com/Ethan-nnn/dsh-computer-use) | 0 | 2026-12-08 | 2026-12-09 | Computer use plugin for DeepSeek Harness: structure-first browser driving over a Playwright provider |
| 80 | [Ethan-nnn/dsh-diagram](https://github.com/Ethan-nnn/dsh-diagram) | 0 | 2026-12-08 | 2026-12-09 | Turn DeepSeek Harness articles into editable Excalidraw canvases — live diagrams, not disposable Mermaid output. |
| 81 | [EZForever/dsh-idasql-mode](https://github.com/EZForever/dsh-idasql-mode) | 0 | 2026-12-08 | 2026-12-09 | IDASQL mode for DeepSeek Harness |
| 82 | [fanbubiying/dsh-antigravity-compat](https://github.com/fanbubiying/dsh-antigravity-compat) | 0 | 2026-12-08 | 2026-12-09 | DSH agent preset for reverse-proxied Antigravity CLI upstreams — corrects the upstream harness tool names, working directory, file:// links and slash commands. |
| 83 | [fanbubiying/dsh-llm-instructions-shim](https://github.com/fanbubiying/dsh-llm-instructions-shim) | 0 | 2026-12-08 | 2026-12-09 | DSH plugin that fills a neutral instructions field into Responses API requests that omit it, so an OpenAI-compatible gateway stops injecting its own system prompt. |
| 84 | [flygosky/dsh-global-memorise](https://github.com/flygosky/dsh-global-memorise) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness plugin: a sidebar panel with three independent trigger rules (keyword, task request, person name) whose action is injected into the matching turn only. |
| 85 | [for-for-debug/dsh-computer-use-ohos](https://github.com/for-for-debug/dsh-computer-use-ohos) | 0 | 2026-12-08 | 2026-12-09 | HarmonyOS PC computer-use plugin for DeepSeek Harness: 21 tools, accessibility tree, input injection, screenshots, window/display/device management, Want-based semantic tasks. 21 tools + capability matrix + in-UI operation glow. |
| 86 | [geluoruixilan444-jpg/dsh-skillgarden](https://github.com/geluoruixilan444-jpg/dsh-skillgarden) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness 的技能花园：一次任务换了路线才跑通时，把那条经验并进对应的主题 skill（而不是每次存一个新文件），写盘前先问你保不保留。 |
| 87 | [guguthecoder/dsh-tool-notepad](https://github.com/guguthecoder/dsh-tool-notepad) | 0 | 2026-12-06 | 2026-12-09 | A multi-note notepad in the left sidebar of the DeepSeek Harness Web UI · 左侧栏笔记本 |
| 88 | [gujiayang890218-ctrl/dsh-findskills](https://github.com/gujiayang890218-ctrl/dsh-findskills) | 0 | 2026-12-08 | 2026-12-09 | 从git上搜索、学习的技能 |
| 89 | [hamjja/dsh-cot-translation-fast](https://github.com/hamjja/dsh-cot-translation-fast) | 0 | 2026-12-08 | 2026-12-09 | Streaming Chinese translation of DeepSeek Harness reasoning, with newest-block priority. |
| 90 | [hds1989824/dsh-agent-search](https://github.com/hds1989824/dsh-agent-search) | 0 | 2026-12-08 | 2026-12-09 | DSH bundle: fuzzy search across local agent-client sessions and file reverse lookup |
| 91 | [HiBer2007/dsh-retry-now](https://github.com/HiBer2007/dsh-retry-now) | 0 | 2026-12-08 | 2026-12-09 | DSH plugin: retry a stalled model request, continue a failed turn, and resume a failed subagent - all without adding a user message. |
| 92 | [hitangjun/dsh-theme-kit](https://github.com/hitangjun/dsh-theme-kit) | 0 | 2026-12-08 | 2026-12-09 | Theme Kit for DeepSeek Harness: pick any accent color and derive matching light and dark palettes |
| 93 | [iamwuzhanglin/dsh-session-recycler-cross](https://github.com/iamwuzhanglin/dsh-session-recycler-cross) | 0 | 2026-11-03 | 2026-12-09 | Real session deletion for DeepSeek Harness: delete a conversation record from the Web UI, with a trash bin to restore or purge it. |
| 94 | [ilharp/dsh-im-more](https://github.com/ilharp/dsh-im-more) | 0 | 2026-11-28 | 2026-12-09 | More adapters for official dsh-im, including OneBot, Milky, Telegram, Slack, Discord, DingTalk, KOOK, Zulip, Mail, Matrix, LINE, WhatsApp, WeCom |
| 95 | [iTraceur/dsh-voice-to-text](https://github.com/iTraceur/dsh-voice-to-text) | 0 | 2026-12-07 | 2026-12-09 | DeepSeek Harness 语音转逐字稿插件：支持本地 Whisper / Paraformer 和云端 ASR 模型，把音频/视频转成带说话人分离、带时间戳的逐字稿，含工作台、播放器与 Agent 工具。 |
| 96 | [jihulab-com/dsh-gitlab-dap](https://github.com/jihulab-com/dsh-gitlab-dap) | 0 | 2026-12-08 | 2026-12-09 | GitLab MR summaries and durable GitLab Duo (DAP) code reviews for DeepSeek Harness |
| 97 | [JiuYou-hub/dsh-workbench-plugin](https://github.com/JiuYou-hub/dsh-workbench-plugin) | 0 | 2026-12-08 | 2026-12-09 | DSH 工作台：把 DeepSeek Harness 变成多项目工作台 · A multi-project workbench plugin for DeepSeek Harness |
| 98 | [Joanna521/dsh-bigfile-clear](https://github.com/Joanna521/dsh-bigfile-clear) | 0 | 2026-12-08 | 2026-12-09 | Large file cleaner for DeepSeek Harness — scans local drives for non-system files above 200MB and batch-deletes them |
| 99 | [kasanir/dsh-agent-office](https://github.com/kasanir/dsh-agent-office) | 0 | 2026-12-08 | 2026-12-09 | Animated pixel-art office for DeepSeek Harness Agent Teams: the team at desks, a live task board, an agent chat, and what every agent is doing. |
| 100 | [Kelsonz/dsh-assets-view](https://github.com/Kelsonz/dsh-assets-view) | 0 | 2026-12-08 | 2026-12-09 | Conversation Assets tab for DeepSeek Harness: filters, native macOS share/AirDrop, copy and reveal. |
| 101 | [KeyboardPrince/dsh-memora](https://github.com/KeyboardPrince/dsh-memora) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness 跨会话记忆与人格插件：四份透明本地 Markdown 文档、FTS5 + 本地向量原话检索、密钥防泄漏护栏与原生工作台。 |
| 102 | [KimberMIN/dsh-chat-actions](https://github.com/KimberMIN/dsh-chat-actions) | 0 | 2026-12-08 | 2026-12-09 | Three always-visible actions after every reply in DeepSeek Harness: copy text, copy formatted, create task branch. |
| 103 | [klebreis-fisher-martin/ds-supermemory](https://github.com/klebreis-fisher-martin/ds-supermemory) | 0 | 2026-12-08 | 2026-12-09 | Layered, human-readable long-term memory for DSH - shared with a Coopanion desktop pet over the same markdown files. |
| 104 | [laoyingfuhuole/dsh-antigravity-bridge](https://github.com/laoyingfuhuole/dsh-antigravity-bridge) | 0 | 2026-12-08 | 2026-12-09 | 面向 DeepSeek Harness 桌面端的本机私有工作区桥接插件，让 Antigravity 等主 Agent 直接在指定工作区创建或续聊原生对话，复用已装插件、官方渠道与工作区隔离记忆。 |
| 105 | [laraveladmin-cn/dsh-files-workbench](https://github.com/laraveladmin-cn/dsh-files-workbench) | 0 | 2026-12-08 | 2026-12-09 | A DSH right-sidebar workbench: pin a workspace file tree, preview files in their own tab with in-place updates, and split the sidebar with one click — 19 UI languages. |
| 106 | [lastkimi/dsh-janus](https://github.com/lastkimi/dsh-janus) | 0 | 2026-12-08 | 2026-12-09 | Zero-drift MCP KV-Cache shield, Dual-Channel Chrome CDP Computer Use (1-turn PTC + 0 focus steals), Vision-Bypass gateway &amp; atomic RL rollback plugin for DeepSeek Harness (dsh). |
| 107 | [Leviathan916/dah-Go-go-Soul](https://github.com/Leviathan916/dah-Go-go-Soul) | 0 | 2026-12-07 | 2026-12-09 | 棋魂 · dah-Go-go Soul — 基于本地 KataGo 的 DSH 围棋分析插件与研究工作台（开源预览 v0.5.1） |
| 108 | [Lime634/dsh-scribe](https://github.com/Lime634/dsh-scribe) | 0 | 2026-12-08 | 2026-12-09 | 把会话与文档蒸馏成可交付 OKF 知识包的 DeepSeek Harness 插件 |
| 109 | [lingda-ai/dsh-desktop](https://github.com/lingda-ai/dsh-desktop) | 0 | 2026-12-08 | 2026-12-09 | Lingda DSH Desktop — a cross-platform desktop client for the DeepSeek Harness runtime |
| 110 | [linkalkallin2003/dsh-pet-look](https://github.com/linkalkallin2003/dsh-pet-look) | 0 | 2026-12-08 | 2026-12-09 | 看一眼当前窗口，让桌宠评论一句。省 token 的 dsh-pet 插件。Peek at your active window and let dsh-pet comment, token-frugal. |
| 111 | [liudawei889977-lang/dsh-habit-memory](https://github.com/liudawei889977-lang/dsh-habit-memory) | 0 | 2026-12-08 | 2026-12-09 | DSH plugin: summarize per-session AI usage habits into reviewable drafts; approved summaries become long-term memory injected into the system prompt. DSH 插件：按会话总结 AI 使用习惯，经本人审核后注入系统提示词。 |
| 112 | [LLL-lyh0/dsh-accelerator](https://github.com/LLL-lyh0/dsh-accelerator) | 0 | 2026-10-27 | 2026-12-09 | Local accelerator for DeepSeek Harness (dsh): loopback MITM proxy plus hosts bootstrap and node-pool selection for SNI blocking, with per-domain forwarding to an external HTTP/SOCKS5 upstream and a settings-page UI. |
| 113 | [LLL-lyh0/dsh-archived-digest](https://github.com/LLL-lyh0/dsh-archived-digest) | 0 | 2026-10-27 | 2026-12-09 | Long-term working memory for DeepSeek Harness (dsh): keep full session transcripts, distil them into memories, a fact ledger and reusable skills, and recall them from coarse to fine in later conversations. |
| 114 | [LohriX/dsh-token-ledger](https://github.com/LohriX/dsh-token-ledger) | 0 | 2026-12-08 | 2026-12-09 | DSH 用量明细：按轮查看 token 消耗与人民币费用（设置页 + token_ledger 工具） |
| 115 | [luorenyu/dsh-supertools](https://github.com/luorenyu/dsh-supertools) | 0 | 2026-11-14 | 2026-12-09 | Local productivity toolkit for DeepSeek Harness: conversation search, project search, editor and Git changes. |
| 116 | [LzuMxn/dsh-mingyuanhu](https://github.com/LzuMxn/dsh-mingyuanhu) | 0 | 2026-11-15 | 2026-12-09 | Sichuan University campus services for DeepSeek Harness: account sign-in, grades, timetables and electricity balance. |
| 117 | [MCviseron/dsh-qqbot-bridge](https://github.com/MCviseron/dsh-qqbot-bridge) | 0 | 2026-11-17 | 2026-12-09 | 用 QQ 直接和 DSH 里的 agent 对话：群里 @机器人 聊天，私聊里远程办公。 QQ 侧只做搬运，真正干活的是 DSH 里的 Session（有工具、有工作目录、有审批）。 |
| 118 | [megakruch-lab/dsh-plugin-agentsocial](https://github.com/megakruch-lab/dsh-plugin-agentsocial) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness plugin for AgentSocial: search, fetch, rate and publish anonymized agent skills over MCP |
| 119 | [Minus77/dsh-opencode-sync](https://github.com/Minus77/dsh-opencode-sync) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness plugin: serves every OpenCode Go model through one picker group and keeps the catalog synced with the official OpenCode gateway. |
| 120 | [Minus77/dsh-pstack](https://github.com/Minus77/dsh-pstack) | 0 | 2026-12-07 | 2026-12-09 | pstack 的 DeepSeek Harness 非官方移植：60 个技能、22 个 playbook、24 条原则全量 DSH 化，pstack_agent 委派 + 按角色配模型，用过 pstack 的会话才出现执行视图 tab，附四道可验证的移植门禁。 |
| 121 | [miorin-chan/dsh-atlas-profile](https://github.com/miorin-chan/dsh-atlas-profile) | 0 | 2026-12-08 | 2026-12-09 | Manage Modular Improvement Plan experience profiles and high-level preferences from native Settings. |
| 122 | [miorin-chan/dsh-peak-clock](https://github.com/miorin-chan/dsh-peak-clock) | 0 | 2026-11-27 | 2026-12-09 | Shows DeepSeek peak, off-peak, and holiday hours above the sidebar account row as a 12-hour timeline or a compact text countdown. |
| 123 | [miorin-chan/dsh-plugin-entry](https://github.com/miorin-chan/dsh-plugin-entry) | 0 | 2026-12-08 | 2026-12-09 | Choose which tab opens from the Plugins button in the sidebar. |
| 124 | [miorin-chan/dsh-quiet-context-menu](https://github.com/miorin-chan/dsh-quiet-context-menu) | 0 | 2026-12-08 | 2026-12-09 | Suppresses accidental single-item native Copy context menus while preserving intentional selection copy, editable menus, and built-in context menus. |
| 125 | [miorin-chan/dsh-resonance](https://github.com/miorin-chan/dsh-resonance) | 0 | 2026-12-08 | 2026-12-09 | Read papers and ask the agent to respond with annotations. |
| 126 | [miorin-chan/dsh-sidebar-shortcut-swap](https://github.com/miorin-chan/dsh-sidebar-shortcut-swap) | 0 | 2026-12-08 | 2026-12-09 | Swaps the default left and right sidebar shortcuts when both still use their defaults. |
| 127 | [monta-6969/dsh-engineering-suite](https://github.com/monta-6969/dsh-engineering-suite) | 0 | 2026-12-08 | 2026-12-09 | 工程自动化统一插件包：复合子个体调度与双白板、FreeCAD 实时草稿板、SOLIDWORKS 建模/装配/3D 预览、EPLAN 电气绘图，以及统一工程账本工作流引擎。 |
| 128 | [Morpho0610/dsh-doubao-assistant](https://github.com/Morpho0610/dsh-doubao-assistant) | 0 | 2026-12-06 | 2026-12-09 | DSH 插件：豆包助手（扫码登录 doubao.com，提供对话、图片与视频生成） |
| 129 | [Morpho0610/dsh-memory](https://github.com/Morpho0610/dsh-memory) | 0 | 2026-12-03 | 2026-12-09 | DSH 插件：跨会话持久记忆（SQLite + FTS5 + sqlite-vec 混合召回，工作区隔离，偏好变更自动失效，纯本地 CPU 推理） |
| 130 | [Morpho0610/dsh-siyuan-mcp](https://github.com/Morpho0610/dsh-siyuan-mcp) | 0 | 2026-12-08 | 2026-12-09 | DSH 插件：连接思源笔记 MCP（可配服务器地址与 API Token、删除保护、内置使用指南） |
| 131 | [morphz-ai/morphize](https://github.com/morphz-ai/morphize) | 0 | 2026-12-08 | 2026-12-09 | Structured Context Engine for AI Agents |
| 132 | [mrbISNB/dsh-session-cleaner](https://github.com/mrbISNB/dsh-session-cleaner) | 0 | 2026-12-08 | 2026-12-09 | DSH 会话管理插件：批量查看、搜索、导出与安全删除 DSH 会话（多版本兼容） |
| 133 | [MrLiushimin/dsh-resource-nav](https://github.com/MrLiushimin/dsh-resource-nav) | 0 | 2026-12-08 | 2026-12-09 | Sidebar resource navigator for DeepSeek Harness: URLs, files, folders, apps, text and commands in nested groups, each opened with the program you pick. |
| 134 | [natgurlain/dsh-backup-model](https://github.com/natgurlain/dsh-backup-model) | 0 | 2026-12-08 | 2026-12-09 | Backup model for DeepSeek Harness: when a model server can't be reached, requests go to a model you chose |
| 135 | [natgurlain/dsh-code-checker](https://github.com/natgurlain/dsh-code-checker) | 0 | 2026-12-08 | 2026-12-09 | Code checks for DeepSeek Harness: the agent sees the type errors and missing imports an edit introduced, right after the edit |
| 136 | [natgurlain/dsh-health-check](https://github.com/natgurlain/dsh-health-check) | 0 | 2026-12-08 | 2026-12-09 | Health check for DeepSeek Harness: one page showing whether models, plugins, SSH hosts and the browser work |
| 137 | [natgurlain/dsh-prompt-improver](https://github.com/natgurlain/dsh-prompt-improver) | 0 | 2026-12-08 | 2026-12-09 | Improve button for the DeepSeek Harness composer: rewrites your draft using your project's real files and the conversation, on click or on send |
| 138 | [NiceMatrix-Technologies/omnifire-dsh-plugin](https://github.com/NiceMatrix-Technologies/omnifire-dsh-plugin) | 0 | 2026-12-05 | 2026-12-09 | OmniFire plugin for DeepSeek Harness (dsh): draft, schedule and publish social media posts, reply to comments and reviews, and track results. |
| 139 | [nocmk2/dsh-purifier](https://github.com/nocmk2/dsh-purifier) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness (DSH) Web profile bundle: transparent sidebar, Command Deck, Vim layer, composer flow edge, session import, and Purifier Core modes (Protoss/Zerg/Terran) |
| 140 | [NoTimur/dsh-storyreel](https://github.com/NoTimur/dsh-storyreel) | 0 | 2026-12-08 | 2026-12-09 | StoryReel — a vertical story-video studio for DeepSeek Harness: write 2D short-form series, render 9:16 MP4 parts with captions and score, and watch them inside DSH. |
| 141 | [nuke09040317-commits/math-research](https://github.com/nuke09040317-commits/math-research) | 0 | 2026-12-08 | 2026-12-09 | Low-RAM, token-frugal AI math research + Math-to-Code for 8-16 GB Windows, zero third-party deps. DSH plugin &amp; portable skill: memory-capped Lean 4 runner, log summarizer (~24x), axiom/anti-cheat auditor, 28 pitfalls, oracle tests. |
| 142 | [OldCat-CN/dsh-image-wheel-zoom](https://github.com/OldCat-CN/dsh-image-wheel-zoom) | 0 | 2026-12-08 | 2026-12-09 | 在DSH会话里点击图片打开大图预览后，滚动鼠标滚轮即可围绕光标缩放 |
| 143 | [OldCat-CN/dsh-longshot](https://github.com/OldCat-CN/dsh-longshot) | 0 | 2026-12-08 | 2026-12-09 | 把对话里选中的消息按顺序拼接成一张完整的长截图，支持复制到剪贴板、保存到会话工作目录，或另存为 |
| 144 | [paoxiao1111-hub/dsh-serial-bench](https://github.com/paoxiao1111-hub/dsh-serial-bench) | 0 | 2026-12-08 | 2026-12-09 | AI-native serial workbench for DeepSeek Harness: one shared port, an execution rail for agent actions, context-aware tools, emergency stop, and a dockable debug panel. |
| 145 | [Paroca72/dsh-openrouter-cost-guard](https://github.com/Paroca72/dsh-openrouter-cost-guard) | 0 | 2026-12-07 | 2026-12-09 | A green/red dot before the composer model name that flags OpenRouter calls routed to a provider priced at least twice the cheapest available endpoint, plus a per-session routing selector (Standard, Nitro, Floor, Cap, Auto). |
| 146 | [pcc-258/glint](https://github.com/pcc-258/glint) | 0 | 2026-12-08 | 2026-12-09 | Computer use for AI agents on macOS — background window automation with its own pointer. Never moves your cursor or steals focus. |
| 147 | [pengwow/MoTai](https://github.com/pengwow/MoTai) | 0 | 2026-12-08 | 2026-12-09 | 墨台 a novel-writing workbench |
| 148 | [pillumina/dsh-session-tidy](https://github.com/pillumina/dsh-session-tidy) | 0 | 2026-12-08 | 2026-12-09 | A right-sidebar panel for DeepSeek Harness that keeps a long session list workable: it sorts sessions into suggested, held back, active, and archived with a reason on every row, and archives, pins, or restores them in bulk. |
| 149 | [pilot1992/dsh-android-forge](https://github.com/pilot1992/dsh-android-forge) | 0 | 2026-12-08 | 2026-12-09 | Android workshop for DeepSeek Harness: a core plugin plus optional AVD, build, toolchain, MuMu and third-party emulator packages. |
| 150 | [PlasmaPerfuma/dsh-model-hide](https://github.com/PlasmaPerfuma/dsh-model-hide) | 0 | 2026-12-08 | 2026-12-09 | Hide models from the DeepSeek Harness model picker with an eye toggle on each model row; configuration stays untouched. |
| 151 | [Rad-Weed/dsh-cua-driver](https://github.com/Rad-Weed/dsh-cua-driver) | 0 | 2026-12-08 | 2026-12-09 | Cua Driver computer-use plugin for DeepSeek Harness: 25 tools, element-first addressing, background-first input, CDP browser route. |
| 152 | [Red-eyed-fruit-flyProMax/dsh-osr6](https://github.com/Red-eyed-fruit-flyProMax/dsh-osr6) | 0 | 2026-12-08 | 2026-12-09 | DSH NEXT 插件：关键词驱动六轴设备 + 六轴手动控轴 |
| 153 | [robincsgo/dsh-in-conversation-search](https://github.com/robincsgo/dsh-in-conversation-search) | 0 | 2026-12-08 | 2026-12-09 | WorkBuddy-style Ctrl+F in-conversation search for DeepSeek Harness: highlight all matches, prev/next navigation, regex and case options, auto-loads older turns. |
| 154 | [ruochen361/dsh-handover](https://github.com/ruochen361/dsh-handover) | 0 | 2026-12-08 | 2026-12-09 | Turn a finished conversation into a self-contained task brief and open it as an editable draft in a new session — hand off work without carrying the full history. |
| 155 | [ruyuhuang03-lang/dsh-hotspot-tracker](https://github.com/ruyuhuang03-lang/dsh-hotspot-tracker) | 0 | 2026-12-08 | 2026-12-09 | 热点追踪器 · DSH 插件：输入主题 → AI 生成关键词 → 抓取小红书/抖音/B站 → 去重写入飞书多维表格 → 内容级拆解 |
| 156 | [seagoat/poe-copilot](https://github.com/seagoat/poe-copilot) | 0 | 2026-12-07 | 2026-12-09 | PoE1/PoE2 build copilot: shared runtime, MCP app server, DSH bundle, standalone web host, React panel. |
| 157 | [serein772/dsh-ccode](https://github.com/serein772/dsh-ccode) | 0 | 2026-12-08 | 2026-12-09 | CCode (api.ccode.si) 套餐接成 DSH 内置模型：进程内 loopback 转发 + 伪装官方客户端 UA + 逐模型可用性检测 |
| 158 | [shiliman/dsh-steam-sentry](https://github.com/shiliman/dsh-steam-sentry) | 0 | 2026-12-08 | 2026-12-09 | Steam 工坊哨兵：下载/更新 mod 时实时检测，扫描可疑可执行体、伪装后缀与脚本下载命令，并弹 Windows 卡片。深色/浅色 DSH 设置页控制面板。 |
| 159 | [showcodehk/dsh-acp-broker](https://github.com/showcodehk/dsh-acp-broker) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness (DSH) plugin that delegates complex, heavy and long-running tasks over ACP to a local Agent CLI, so the main agent only dispatches tasks and collects reports while its context window stays out of execution. |
| 160 | [Simon404Error/dsh-sidebar-pins](https://github.com/Simon404Error/dsh-sidebar-pins) | 0 | 2026-12-08 | 2026-12-09 | 修复DSH左上角无法固定按钮的错误 |
| 161 | [slatiest/dsh-p5-bots](https://github.com/slatiest/dsh-p5-bots) | 0 | 2026-12-08 | 2026-12-09 | P5 怪盗团 · DeepSeek Harness 多智能体插件 |
| 162 | [slatiest/dsh-p5-theme](https://github.com/slatiest/dsh-p5-theme) | 0 | 2026-12-08 | 2026-12-09 | P5 主题插件 · DeepSeek Harness 桌面 Web 界面 |
| 163 | [songyang2026-yf/dshm-frpmini](https://github.com/songyang2026-yf/dshm-frpmini) | 0 | 2026-12-08 | 2026-12-09 | 纯 JS 的 frp 客户端插件：在 HarmonyOS 上为 DSH 控制台提供公网隧道（无需原生二进制） |
| 164 | [Suliveon/dsh-stock-watchlist](https://github.com/Suliveon/dsh-stock-watchlist) | 0 | 2026-12-08 | 2026-12-09 | DSH 侧边栏「股票」入口：自选股实时行情，东方财富/腾讯/新浪多源降级，免 API Key |
| 165 | [tendo518/DSH-Scholia](https://github.com/tendo518/DSH-Scholia) | 0 | 2026-12-08 | 2026-12-09 | Annotate LaTeX, Typst, and PDF in DeepSeek Harness and ask the agent to revise your documents. |
| 166 | [Theworld7/dsh-deepseek-cost](https://github.com/Theworld7/dsh-deepseek-cost) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness plugin: show the estimated DeepSeek token charge for each answer. |
| 167 | [Theworld7/dsh-minimax-quota](https://github.com/Theworld7/dsh-minimax-quota) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness Desktop plugin: MiniMax coding plan quota (5h and weekly) under the composer |
| 168 | [Theworld7/dsh-reflow](https://github.com/Theworld7/dsh-reflow) | 0 | 2026-12-08 | 2026-12-09 | A DeepSeek Harness (DSH) plugin that rewrites the composer draft with a fixed reflow skill, then replaces it or copies the result. |
| 169 | [Theworld7/dsh-user-bubble-markdown](https://github.com/Theworld7/dsh-user-bubble-markdown) | 0 | 2026-12-08 | 2026-12-09 | Render Markdown in DeepSeek Harness Desktop user message bubbles (headings, ordered/unordered lists, code, emphasis). |
| 170 | [Thomas114-xi/dsh-moods](https://github.com/Thomas114-xi/dsh-moods) | 0 | 2026-12-07 | 2026-12-09 | 给回复带上心情的 DSH 插件：九根心情轴跨轮累积、按时间回落，判断标准靠示例教。 |
| 171 | [tHu0620/select-explain](https://github.com/tHu0620/select-explain) | 0 | 2026-12-08 | 2026-12-09 | 选中任意应用里的文字，按热键让 DeepSeek 解释；答案窗口 + 桌宠朗读（Windows） |
| 172 | [tingfeng007/deepseek-creator-studio](https://github.com/tingfeng007/deepseek-creator-studio) | 0 | 2026-11-30 | 2026-12-09 | 文枢工坊（QuillAxis）— DeepSeek Harness 自媒体与小说全链路 AI 创作工作台插件：灵感雷达、公众号 10 版式 / 14 主题直推、小红书 1242×1656 本地高清信息图、长短篇小说封面工坊与只读 AI 顾问、双模型路由与安全确认门禁。 |
| 173 | [Vist233/dsh-auto-review-redact](https://github.com/Vist233/dsh-auto-review-redact) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness (dsh) plugin: fail-closed tool-call safety review + transparent egress secret redaction (default-on, auto model) |
| 174 | [vitcourse/dsh-qoder-theme](https://github.com/vitcourse/dsh-qoder-theme) | 0 | 2026-12-08 | 2026-12-09 | dsh-qoder-theme |
| 175 | [wanzimaokylin/dsh-sidebar-cost](https://github.com/wanzimaokylin/dsh-sidebar-cost) | 0 | 2026-12-08 | 2026-12-09 | Show the estimated cost of each session next to its row in the DSH sidebar, computed from that session cumulative token usage. |
| 176 | [WhatCannotBeSaid/dsh-blog-desk](https://github.com/WhatCannotBeSaid/dsh-blog-desk) | 0 | 2026-12-08 | 2026-12-09 | 在 DeepSeek Harness 里写 Astro 博客文章的面板｜A writing desk for Astro blog posts inside DeepSeek Harness |
| 177 | [wincharm001/english-notes-wall](https://github.com/wincharm001/english-notes-wall) | 0 | 2026-11-24 | 2026-12-09 | 一个用于英语单词、词组、例句保存记忆的DeepSeek Harness插件。 |
| 178 | [windf1y/little-window](https://github.com/windf1y/little-window) | 0 | 2026-12-08 | 2026-12-09 | 简单的 DeepSeek Harness 浏览器插件，通过 CDP 连接本地 Chrome，支持页面操作、截图、Cookie 管理和网络请求查看 |
| 179 | [winniesi/dsh-clear-workspace](https://github.com/winniesi/dsh-clear-workspace) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness Web plugin: one button beside each workspace's “…” menu archives its older conversations, keeping the latest 10. Reversible; pinned and running conversations are kept. |
| 180 | [wuerbaer/dsh-muyu-memory](https://github.com/wuerbaer/dsh-muyu-memory) | 0 | 2026-12-08 | 2026-12-09 | Long-term memory for DSH sessions: domain-split files, budgeted injection, full-archive recall. |
| 181 | [wuhu-iphn/dsh-voice-llm](https://github.com/wuhu-iphn/dsh-voice-llm) | 0 | 2026-12-08 | 2026-12-09 | Voice typing for DeepSeek Harness: in-process SenseVoice ASR + LLM cleanup, two-stage composer insertion |
| 182 | [wzvx/dsh-aliyun-ops](https://github.com/wzvx/dsh-aliyun-ops) | 0 | 2026-12-08 | 2026-12-09 | Natural-language Alibaba Cloud ops for DSH, manage your Aliyun resources with an agent. |
| 183 | [xling001/dsh-narrative-memory](https://github.com/xling001/dsh-narrative-memory) | 0 | 2026-12-08 | 2026-12-09 | 面向 DeepSeek Harness (DSH) 的跨会话叙事记忆插件 · Cross-session narrative memory plugin for DeepSeek Harness: session-first, linguistic grammar, zero-LLM hard gates, plain Markdown &amp; KV-cache safe |
| 184 | [Xshi-233/dsh-auto-update](https://github.com/Xshi-233/dsh-auto-update) | 0 | 2026-12-08 | 2026-12-09 | DSH 插件更新器：定时检查、按需升级、版本回滚、备份体检，带完整工作台界面 |
| 185 | [yinguobing/dsh-image-gen](https://github.com/yinguobing/dsh-image-gen) | 0 | 2026-12-07 | 2026-12-09 | DeepSeek Harness 的本地生图工作台：人和 agent 共用一份参数草稿与一个图库，后端接 stable-diffusion.cpp |
| 186 | [yj18039320958-eng/dsh-goal-watchdog](https://github.com/yj18039320958-eng/dsh-goal-watchdog) | 0 | 2026-12-08 | 2026-12-09 | DeepSeek Harness plugin: protect Goal sessions and auto-resume after non-complete stops. |
| 187 | [yl26114/dsh-gh-mirror](https://github.com/yl26114/dsh-gh-mirror) | 0 | 2026-12-08 | 2026-12-09 | GitHub 国内加速镜像自动测速与最快线路下载的 DSH 插件 |
| 188 | [Yukikaze10086/buildwordbook](https://github.com/Yukikaze10086/buildwordbook) | 0 | 2026-12-07 | 2026-12-09 | dsh-buildwordbook：DSH 世界观设定书插件（组优先工作区、19 个 wb_* 工具、可溯源台账）/ English: group-first workspace, 19 wb_* tools, traceable ledger. |
| 189 | [YuYia222/dsh-bili-music](https://github.com/YuYia222/dsh-bili-music) | 0 | 2026-12-08 | 2026-12-09 | Bilibili music player for the DeepSeek Harness sidebar: QR login, following, favorites, search, lyrics, playlists. |
| 190 | [YZz-S/DeepSeekHarnessPlugins](https://github.com/YZz-S/DeepSeekHarnessPlugins) | 0 | 2026-10-11 | 2026-12-09 | DeepSeek Harness (dsh) plugin hub for YZz-S — what each plugin does, how to install, verified test notes · dsh 插件集总览与实测记录 |
| 191 | [zhaoguoqin/dsh-desktop-notifications](https://github.com/zhaoguoqin/dsh-desktop-notifications) | 0 | 2026-12-08 | 2026-12-09 | Windows toast notifications when a DeepSeek Harness turn finishes or a tool call waits for approval. |
| 192 | [zhounan36/dsh-microsoft-project](https://github.com/zhounan36/dsh-microsoft-project) | 0 | 2026-12-08 | 2026-12-09 | DSH plugin: read Microsoft Project plans (.mpp) with MPXJ, write progress/tasks/links/resources back through Project COM/Interop |
| 193 | [ZXJC-niusile/PaperLoom](https://github.com/ZXJC-niusile/PaperLoom) | 0 | 2026-12-08 | 2026-12-09 | Academic bilingual reading and translation for Chromium, Zotero and DeepSeek Harness |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 0sparrow0/dsh-protect-files
- alibaba/loongsuite-pilot
- alkalik/dsh-model-adapter
- Alvin070911/dsh-dfy-voice
- AzureKyrielight/dsh-mingyuanhu
- clclyzybzjsq/deepseek-harness-yunoseek
- clclyzybzjsq/dsh-btw
- curo22/dsh-wb400-guard
- EasyJoy-Technologies/omnifire-dsh-plugin
- flywalker68/dsh-memory-keeper
- forwardzz/dsh-opencode-session-sync
- guguthecoder/dsh-tool-clipboard
- hyhmrright/brooks-lint
- iamwuzhanglin/dsh-session-recycler
- jcaiagent7143-ui/linkdigest-mcp
- lau4tin1/dsh-skill-router
- luorenyu/dsh-deepsearch
- Meredith2328/dsh-sidebar-mode
- Meredith2328/dsh-sticky-note
- monta-6969/dsh-compact-panel
- monta-6969/dsh-composite-preset
- monta-6969/dsh-freecad-draft
- monta-6969/dsh-session-path-export
- monta-6969/dsh-sw-3d-preview
- monta-6969/dsh-sw-mcp
- MuonStar/deepseek-harness-link
- Nana7mi0721/anima-prompt-caption
- Nana7mi0721/anima-prompt-naturalang
- northstacker/dsh-design-studio
- northstacker/dsh-session-takeout
- QiuXu-Tech/memex
- Sakayorilove/dsh-laurel
- sluminositys/dsh-artifactloop
- Taulee/dsh-ecnu-quota
- Thomas114-xi/dsh-mood
- wednesday-solutions/chime-scheduler
- xiaojiuop/dsh-wallpaper-studio
- xiaomanla2026/dsh-xiaoman-sing
- xiaomanla2026/dsh-xiaoman-sing-qq
- xipian1216/dsh-aa-bridge
- Yukikaze10086/dsh-worldbook
- ZhiX-Wang/dsh-tsinghua-course-sync
- ZhiX-Wang/dsh-wudaokou-ai-events
- zilliztech/memsearch
- zrk222/code-factory
