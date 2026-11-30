---
title: '从万兴科技、JetBrains 到 Adobe：AI 推理成本重塑下，SaaS 软件的终局是什么？'
date: '2026-11-30'
description: '沿用基本面财报复盘框架，横向拆解万兴科技、JetBrains 与 Adobe 三类软件公司的收入结构、毛利变化与 AI 商业化质量，并推演 SaaS 从「按席位卖工具」向「按结果交付服务」演进的产业终局与 Micro SaaS 切入策略。'
keywords: [SaaS终局, 万兴科技, JetBrains, Adobe, AI商业化, 推理成本, 价值投资, 财报分析, Agent, Micro SaaS, 席位经济]
tags: [价值投资, AI投资, SaaS, 财报分析, 企业分析, 商业模式]
author: DoggyDad
category: investment
recommendedFor: 关注软件/SaaS 商业模式演进、AI 应用层盈利能力以及独立软件产品定位的投资者与工程师
rating: 4.5
takeaways:
  - 万兴科技 AI 积分与调用量高速增长，但核心视频业务下滑、服务器推理成本占比升至 7.72%，削减 1.61 亿元销售费用仍无法抵消 1.75 亿元毛利损失，尚未确认基本面向上拐点。
  - 横向对比三家公司：2021–2025 营收五年复利均在 10.5%–12.7% 之间，但盈利质量天差地别——Adobe 凭借专业标准与企业全链路工作流保持 36.6% 营业利润率与 42.2% 现金流率，JetBrains 依托开发者生态保持近 40% 现金流率但利润承压，万兴则受困于 57.1% 的高销售费用率。
  - 生成式 AI 打破了传统软件「近零边际交付成本」的假设：无论万兴还是 Adobe（订阅成本同比 +24%），AI 都在同时拉升收入故事与持续推理/托管成本，而三家公司目前均未充分披露 AI 业务独立损益。
  - SaaS 的终局不是软件消失，而是从 Software as a Service（按席位卖工具）转向 Service as Software（按工作流与可验收结果交付）；壁垒正从 UI 界面迁移至核心记录数据、执行权限、深度工作流与客户分发。
---

> **研究与口径说明：** 本文整理自围绕「万兴科技 → JetBrains → Adobe → SaaS 终局」展开的四轮连续深度复盘，保留全部核心论证、财务数据、测算公式、原始公告链接，并重绘了关键财务图表与两个可交互情景测算模型。文中财务数据沿用公开披露与讨论口径，未重新独立审计；需特别注意 **JetBrains 财务数据为捷克单体口径，不代表全球合并报表**；所有估值区间、情景测算与风险排序均为分析假设，不构成任何投资建议。

<style>
  .saas-fig {
    margin: 1.6rem 0 2.1rem;
    padding: 1.2rem 1.3rem;
    border: 1px solid var(--color-border, #ded7ca);
    border-radius: 10px;
    background: var(--color-surface-raised, var(--color-surface, #fffdf8));
    color: var(--color-text, #36322c);
    break-inside: avoid;
  }
  .saas-fig figcaption {
    font-weight: 700;
    font-size: 0.98rem;
    color: var(--color-heading, currentColor);
    margin-bottom: 0.85rem;
    line-height: 1.45;
  }
  .saas-fig figcaption small {
    display: inline-block;
    font-weight: 400;
    font-size: 0.78rem;
    color: var(--color-text-muted, #81786d);
    margin-left: 0.35rem;
  }
  .saas-fig svg {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
  }
  .saas-grid {
    stroke: var(--color-border, #ded7ca);
  }
  .saas-axis {
    stroke: var(--color-text-muted, #81786d);
  }
  .saas-lbl {
    fill: var(--color-text-muted, #81786d);
    font-size: 11px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .saas-val {
    fill: var(--color-heading, #24211d);
    font-size: 11px;
    font-weight: 700;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .saas-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.2rem;
    margin-top: 0.75rem;
    font-size: 0.78rem;
    color: var(--color-text-soft, #5f584f);
  }
  .saas-legend span {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }
  .saas-dot {
    width: 10px;
    height: 10px;
    border-radius: 2px;
    display: inline-block;
  }
  .saas-arch {
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
    margin-top: 0.4rem;
  }
  .saas-layer {
    padding: 0.75rem 1rem;
    border: 1px solid var(--color-border, #ded7ca);
    border-radius: 8px;
    background: var(--color-surface, #fbf9f4);
  }
  .saas-layer strong {
    display: block;
    font-size: 0.9rem;
    color: var(--color-heading, #24211d);
  }
  .saas-layer span {
    display: block;
    margin-top: 0.2rem;
    font-size: 0.8rem;
    color: var(--color-text-soft, #5f584f);
    line-height: 1.55;
  }
  .saas-layer-arrow {
    text-align: center;
    font-size: 0.8rem;
    color: var(--color-text-muted, #81786d);
    line-height: 1;
  }
  .saas-model {
    margin: 1.6rem 0 2.1rem;
    padding: 1.25rem 1.35rem;
    border: 1px solid var(--color-border, #ded7ca);
    border-radius: 10px;
    background: var(--color-surface-raised, #fffdf8);
  }
  .saas-model-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.75rem;
    padding-bottom: 0.85rem;
    margin-bottom: 1rem;
    border-bottom: 1px solid var(--color-border, #ded7ca);
  }
  .saas-model-head h3 {
    margin: 0 !important;
    font-size: 1.05rem !important;
    color: var(--color-heading, #24211d);
  }
  .saas-tabs {
    display: inline-flex;
    border: 1px solid var(--color-border, #ded7ca);
    border-radius: 6px;
    padding: 2px;
    background: var(--color-surface, #fbf9f4);
  }
  .saas-tab-btn {
    border: 0;
    background: transparent;
    color: var(--color-text-soft, #5f584f);
    padding: 0.28rem 0.75rem;
    font-size: 0.8rem;
    font-weight: 600;
    border-radius: 4px;
    cursor: pointer;
  }
  .saas-tab-btn.is-active {
    background: var(--color-heading, #24211d);
    color: var(--color-bg, #f4f0e8);
  }
  .saas-controls {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.9rem 1.4rem;
  }
  .saas-ctrl label {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-size: 0.84rem;
    color: var(--color-text-soft, #5f584f);
    margin-bottom: 0.25rem;
  }
  .saas-ctrl output {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-weight: 700;
    color: var(--color-heading, #24211d);
  }
  .saas-ctrl input[type='range'] {
    width: 100%;
    accent-color: var(--color-accent, #a34a2a);
    cursor: pointer;
  }
  .saas-metrics {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0.75rem;
    margin-top: 1.15rem;
    padding-top: 1rem;
    border-top: 1px solid var(--color-border, #ded7ca);
  }
  .saas-metric {
    padding: 0.7rem 0.8rem;
    border: 1px solid var(--color-border, #ded7ca);
    border-radius: 8px;
    background: var(--color-surface, #fbf9f4);
  }
  .saas-metric small {
    display: block;
    font-size: 0.72rem;
    color: var(--color-text-muted, #81786d);
    margin-bottom: 0.25rem;
  }
  .saas-metric strong {
    display: block;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 1.02rem;
    color: var(--color-heading, #24211d);
  }
  .saas-model-note {
    margin: 0.85rem 0 0 !important;
    font-size: 0.78rem;
    color: var(--color-text-muted, #81786d);
    line-height: 1.6;
  }
  .saas-check-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
    margin: 1.25rem 0 1.75rem;
  }
  .saas-check-card {
    padding: 1rem 1.1rem;
    border: 1px solid var(--color-border, #ded7ca);
    border-radius: 8px;
    background: var(--color-surface, #fbf9f4);
  }
  .saas-check-card h4 {
    margin: 0 0 0.65rem !important;
    font-size: 0.92rem;
    color: var(--color-heading, #24211d);
  }
  .saas-check-card ul {
    margin: 0 !important;
    padding-left: 1.15rem !important;
    font-size: 0.86rem;
    line-height: 1.65;
  }
  .saas-formula {
    margin: 1rem 0 1.25rem;
    padding: 0.8rem 1.05rem;
    border: 1px solid var(--color-border, #ded7ca);
    border-radius: 8px;
    background: var(--color-surface, #fbf9f4);
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.88rem;
    color: var(--color-heading, #24211d);
    overflow-x: auto;
  }
  @media (max-width: 720px) {
    .saas-controls,
    .saas-metrics,
    .saas-check-grid {
      grid-template-columns: 1fr;
    }
  }
</style>

上一篇我们用五年财报与产业链 ROIC 框架复盘了处于 AI 算力上游的 [NVIDIA](/posts/investment/34-nvidia-five-year-earnings-and-ai-roic/)。这一次，我们把镜头转向应用软件与 SaaS 层——从 A 股大众创意软件代表**万兴科技（300624.SZ）**切入，横向拉入专业开发者工具标杆 **JetBrains** 与创意工业标准 **Adobe**，最后回答一个所有软件投资者和独立开发者都绕不开的问题：**当 AI 推理成本重塑软件的单位经济模型后，SaaS 的终局究竟是什么？**

---

## 一、万兴科技（300624.SZ）：AI 指标亮眼，但基本面拐点尚未确认

**核心结论：** 万兴科技当前呈现「传统业务承压、AI 商业化指标提速，但整体盈利与现金创造能力同步恶化」的分化格局，**尚未确认基本面向上拐点**。

2026 年前三季度，万兴科技实现营收 **10.16 亿元**（同比 **-11.07%**），归母净亏损 **1.03 亿元**（亏损同比扩大 **67.55%**），经营活动现金净流出 **7,817 万元**。

### 1.1 近五年三季度与连续七季走势：2026 年连续三季环比下滑

| 季度 | 营收（亿元） | 营收同比 | 归母净利润（万元） |
| :--- | ---: | ---: | ---: |
| 2022Q3 | 2.981 | +17.37% | 1,268 |
| 2023Q3 | 3.776 | +26.67% | 2,112 |
| 2024Q3 | 3.477 | -7.93% | -2,999 |
| 2025Q3 | 3.824 | +9.99% | -878 |
| **2026Q3** | **3.098** | **-18.97%** | **-3,421** |

若拉近观察 2025Q1 至 2026Q3 连续七个单季：营收依次为 `3.796 → 3.804 → 3.824 → 3.904 → 3.687 → 3.374 → 3.098` 亿元，2026 年已连续三个季度环比下滑；同期归母净利润依次为 `-3,281 → -1,999 → -878 → -2,964 → -4,798 → -2,100 → -3,421` 万元，连续七个单季亏损。

<figure class="saas-fig">
  <figcaption>图 1｜万兴科技近七个季度营收与归母净利润走势 <small>2025Q1–2026Q3｜柱状为单季营收（亿元），下方标注归母净利润（万元）</small></figcaption>
  <svg viewBox="0 0 680 250" role="img" aria-label="万兴科技 2025Q1 至 2026Q3 单季营收与归母净利润走势图">
    <line class="saas-grid" x1="52" y1="30" x2="655" y2="30" stroke-dasharray="3,3" />
    <line class="saas-grid" x1="52" y1="75" x2="655" y2="75" stroke-dasharray="3,3" />
    <line class="saas-grid" x1="52" y1="120" x2="655" y2="120" stroke-dasharray="3,3" />
    <line class="saas-axis" x1="52" y1="165" x2="655" y2="165" />
    <text class="saas-lbl" x="44" y="34" text-anchor="end">4.5</text>
    <text class="saas-lbl" x="44" y="79" text-anchor="end">3.0</text>
    <text class="saas-lbl" x="44" y="124" text-anchor="end">1.5</text>
    <text class="saas-lbl" x="44" y="169" text-anchor="end">0.0</text>
    <!-- 25Q1: 3.796 -->
    <rect x="74" y="51" width="48" height="114" rx="3" fill="#326b91" opacity="0.88" />
    <text class="saas-val" x="98" y="44" text-anchor="middle">3.80</text>
    <text class="saas-lbl" x="98" y="185" text-anchor="middle">25Q1</text>
    <text x="98" y="205" text-anchor="middle" font-size="10.5" fill="#a34a2a" font-family="ui-monospace,monospace">-3281万</text>
    <!-- 25Q2: 3.804 -->
    <rect x="160" y="51" width="48" height="114" rx="3" fill="#326b91" opacity="0.88" />
    <text class="saas-val" x="184" y="44" text-anchor="middle">3.80</text>
    <text class="saas-lbl" x="184" y="185" text-anchor="middle">25Q2</text>
    <text x="184" y="205" text-anchor="middle" font-size="10.5" fill="#a34a2a" font-family="ui-monospace,monospace">-1999万</text>
    <!-- 25Q3: 3.824 -->
    <rect x="246" y="50" width="48" height="115" rx="3" fill="#326b91" opacity="0.88" />
    <text class="saas-val" x="270" y="43" text-anchor="middle">3.82</text>
    <text class="saas-lbl" x="270" y="185" text-anchor="middle">25Q3</text>
    <text x="270" y="205" text-anchor="middle" font-size="10.5" fill="#a34a2a" font-family="ui-monospace,monospace">-878万</text>
    <!-- 25Q4: 3.904 -->
    <rect x="332" y="48" width="48" height="117" rx="3" fill="#326b91" opacity="0.88" />
    <text class="saas-val" x="356" y="41" text-anchor="middle">3.90</text>
    <text class="saas-lbl" x="356" y="185" text-anchor="middle">25Q4</text>
    <text x="356" y="205" text-anchor="middle" font-size="10.5" fill="#a34a2a" font-family="ui-monospace,monospace">-2964万</text>
    <!-- 26Q1: 3.687 -->
    <rect x="418" y="54" width="48" height="111" rx="3" fill="#a34a2a" opacity="0.85" />
    <text class="saas-val" x="442" y="47" text-anchor="middle">3.69</text>
    <text class="saas-lbl" x="442" y="185" text-anchor="middle">26Q1</text>
    <text x="442" y="205" text-anchor="middle" font-size="10.5" fill="#a34a2a" font-weight="700" font-family="ui-monospace,monospace">-4798万</text>
    <!-- 26Q2: 3.374 -->
    <rect x="504" y="64" width="48" height="101" rx="3" fill="#a34a2a" opacity="0.88" />
    <text class="saas-val" x="528" y="57" text-anchor="middle">3.37</text>
    <text class="saas-lbl" x="528" y="185" text-anchor="middle">26Q2</text>
    <text x="528" y="205" text-anchor="middle" font-size="10.5" fill="#a34a2a" font-weight="700" font-family="ui-monospace,monospace">-2100万</text>
    <!-- 26Q3: 3.098 -->
    <rect x="590" y="72" width="48" height="93" rx="3" fill="#a34a2a" />
    <text class="saas-val" x="614" y="65" text-anchor="middle">3.10</text>
    <text class="saas-lbl" x="614" y="185" text-anchor="middle">26Q3</text>
    <text x="614" y="205" text-anchor="middle" font-size="10.5" fill="#a34a2a" font-weight="700" font-family="ui-monospace,monospace">-3421万</text>
    <text class="saas-lbl" x="52" y="236">注：2026 年起单季营收连续三季环比回落（3.90 → 3.69 → 3.37 → 3.10 亿元），同期归母净利润持续为负。</text>
  </svg>
</figure>

### 1.2 收入、利润、现金流与费用剪刀差

| 年度 / 期间（亿元） | 营收 | 归母净利润 | 扣非净利润 | 经营现金流 | ROE |
| :--- | ---: | ---: | ---: | ---: | ---: |
| 2023 全年 | 14.81 | +0.86 | +0.90 | +2.34 | +7.69% |
| 2024 全年 | 14.40 | -1.63 | -1.61 | +0.33 | -13.24% |
| 2025 全年 | 15.33 | -0.91 | -1.38 | +0.21 | -8.46% |
| **2026 前三季度** | **10.16** | **-1.03** | **-1.22** | **-0.78** | **-10.57%** |

对比 2025 年前三季度与 2026 年前三季度，可以看到一组非常关键的财务剪刀差：
- **营业成本逆势大增**：由 `0.94` 亿元增至 `1.42` 亿元（**+51.49%**）；
- **毛利与毛利率双降**：毛利润由 `10.48` 亿元降至 `8.73` 亿元（减少约 `1.75` 亿元），毛利率从 `91.77%` 跌至 **`85.98%`**；
- **控费难抵毛利损失**：销售费用从 `6.66` 亿元压降至 `5.05` 亿元（销售费用率由 `58.26%` 降至 `49.71%`），但削减 **1.61 亿元** 营销费用仍不足以弥补约 **1.75 亿元** 的毛利缩水，导致营业利润由 `-0.59` 亿元进一步恶化至 `-1.02` 亿元；
- **现金流压力显现**：Q3 单季经营现金流虽保持正值（`1,076` 万元），但同比大幅下滑约 **65%**。

### 1.3 AI 商业化增速 vs 持续推理成本的现实检验

从业务构成看，2025 年视频创意仍是绝对基本盘（`10.22` 亿元，占比 `66.65%`，同比 `+6.28%`），其次为实用工具（`3.03` 亿元，占比 `19.75%`，同比 `+29.50%`）、文档创意（`1.09` 亿元，占比 `7.14%`，同比 `-6.38%`）、绘图创意（`0.92` 亿元，占比 `6.01%`，同比 `-24.20%`）及其他（`0.45%`）。但到了 **2026H1**：
- **视频创意**营收降至 `4.62` 亿元（同比 **-9.78%**），营业成本却大增 **+56.02%**，毛利率下滑至 `85.72%`；
- **实用工具**营收 `1.60` 亿元（同比 `+10.45%`），成本暴增 **+126.48%**，毛利率降至 `87.44%`。

公司披露的 AI 增长亮点相当吸睛：2026 前三季度 Filmora AI 积分销售增长超 **50%**，Media.io 营收增长超 **70%**，UniConverter、PDFelement AI 积分增长超 **70%**，AI 服务器累计调用超 **14 亿次**。但一个尖锐的矛盾摆在面前：**为什么多项 AI 增速超过 50%–70%，公司整体营收却下滑了 11.07%？**

在看到 **AI 绝对收入体量、独立付费人数、续费率、独立毛利率以及单次调用收入/成本差** 之前，高百分比增速无法直接推导为盈利拐点。更实质的结构变化体现在**服务器费用**上：
- 2024 全年：`4,493` 万元（约占营收 **3.12%**）
- 2025 全年：`8,012` 万元（约占营收 **5.23%**）
- 2025H1 → 2026H1：`3,176` 万元 → `5,450` 万元（占营收比重升至 **7.72%**）

传统工具软件的魅力在于「一次研发、近零边际交付成本」；而生成式 AI 每次调用都会产生持续的算力推理成本。叠加 2025 年销售（`8.75` 亿）、研发（`4.32` 亿）、管理（`2.24` 亿）三项费用合计几乎吞噬 **100% 营收**，以及「天幕」研发资本化 `5,324` 万元（资本化率 `10.97%`，跨期分析需做费用化还原调整），成本端的刚性上升让盈利修复阻力重重。

### 1.4 商业模式、现金桥与估值反推

衡量消费级订阅软件的核心公式是：

<div class="saas-formula">LTV / CAC = 客户生命周期贡献利润 ÷ 客户获取成本</div>

在 AI 时代，分子「贡献利润」必须扣除**模型推理、算力托管、支付通道及其他变动成本**。尽管「销售费用下降伴随营收同步下滑」不能直接画上严格因果等号，但它强烈提示了**重买量/重营销获客模式**的结构性脆弱。同时，万兴各条产品线均处于强手环伺的竞争环境中：
- **Filmora** 面对 CapCut、Adobe Premiere、DaVinci Resolve；
- **Media.io** 面对可灵、Runway、Google 视频生成模型；
- **PDFelement** 面对 Adobe Acrobat；
- **Edraw** 面对 XMind、Miro；
- **UniConverter** 面对大量免费本地与在线工具。

从资产负债与现金变动看，2025 年末至 2026Q3 末（亿元）：货币资金由 `5.98 → 2.47`，交易性金融资产由 `0.21 → 0.52`，现金及现金等价物由 `5.54 → 2.21`，归母净资产由 `10.24 → 9.40`，短期借款由 `1.14 → 0.24`，在建工程由 `1.05 → 1.83`。拆解现金等价物减少 `3.33` 亿元的去向：

<div class="saas-formula">期初 5.54 + 经营(-0.78) + 投资(-1.47) + 筹资(-0.93) + 汇率(-0.14) = 期末 2.21 亿元</div>

同期自由现金流 `FCF = 经营现金流 - 资本开支 = -0.782 - 0.689 = -1.471` 亿元（2025 年同期约 `-1.410` 亿元）。客观而言，现金下降不能全部等同于经营烧钱（其中包含偿还借款与理财/基建投资），但 FCF 持续为负是客观事实。

按参考股价 `45.29` 元计算：市值约 `87.6` 亿元，TTM 收入 `14.06` 亿元，TTM 归母亏损 `1.33` 亿元，对应 **PS 6.23 倍、PB 9.31 倍**。若投资者要求未来 3 年获得 **8% 年化回报**，则 3 年后目标市值需达到 **110.35 亿元**；假设稳态净利率恢复至 **15%**：

| 退出 PE 假设 | 3 年后所需净利润 | 对应所需营收（按 15% 净利率） | 相对当前 TTM 营收（14.06 亿）要求 |
| :--- | ---: | ---: | ---: |
| 25 倍 | 4.41 亿元 | 29.43 亿元 | 需翻倍以上（+109%） |
| 35 倍 | 3.15 亿元 | 21.02 亿元 | 需增长 +50% |
| 45 倍 | 2.45 亿元 | 16.35 亿元 | 需增长 +16% 且净利率大幅逆转 |
| 60 倍 | 1.84 亿元 | 12.26 亿元 | 依赖极高估值溢价与盈利反转 |

### 1.5 拐点确认与证伪清单（Kill Criteria）

<div class="saas-check-grid">
  <div class="saas-check-card">
    <h4>拐点确认条件（需多项共振）</h4>
    <ul>
      <li>连续两个季度营收恢复同比正增长；</li>
      <li>核心视频创意业务止跌并恢复增长；</li>
      <li>综合毛利率重新回升至 <strong>88%</strong> 以上；</li>
      <li>营销投放效率改善（控费不再伴随收入失速）；</li>
      <li>连续两个季度实现扣非净利润转正；</li>
      <li>TTM 经营现金流与自由现金流双双转正；</li>
      <li>AI 业务独立贡献利润获得财报数据验证。</li>
    </ul>
  </div>
  <div class="saas-check-card">
    <h4>证伪条件（Kill Criteria）</h4>
    <ul>
      <li>核心视频业务下滑趋势无法被 AI 新收入抵消；</li>
      <li>服务器推理费用继续高速攀升且毛利率跌破 <strong>85%</strong>；</li>
      <li>削减营销费用持续触发营收同步萎缩；</li>
      <li>未来四个季度自由现金流（FCF）继续为负；</li>
      <li>账面现金持续消耗并开始依赖外部融资输血；</li>
      <li>AI 业务长期仅披露百分比增速，缺失绝对收入与利润。</li>
    </ul>
  </div>
</div>

**阶段判断：** 目前尚未确认反转，不作为重仓候选；后续跟踪应重点追问三件事——营销费用真实去向、自研模型相对外采的经济性，以及管理层历史业绩承诺的兑现度。

---

## 二、加入 JetBrains：专业开发生态的高黏性，与 AI 防守战的利润压力

把万兴科技放在单一坐标系里容易只见树木。若引入深受全球程序员信赖的 **JetBrains**，两种截然不同的软件护城河就会立刻显形：
- **JetBrains**：扎根专业开发者核心生产工作流与企业批量采购，产品本身具备高切换成本与潜在强黏性；
- **万兴科技**：偏大众轻量化创意工具，获客高度依赖外部流量广告与 SEO 分发。

*(注：以下 JetBrains 财务数据来自捷克单体主体披露，单位为亿捷克克朗 CZK，与全球集团合并口径不可混用；例如集团官方披露收入增长 25.69%，与捷克单体增速差异明显。同时，两家公司的真实 CAC、LTV 与净留存率缺乏完全同口径数据。)*

### 2.1 JetBrains 捷克主体五年财务（亿 CZK）

| 年份 | 收入 | EBIT | 净利润 | 经营现金流 | 净利率 | 经营现金流率 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 2021 | 99.26 | 48.35 | 39.71 | 40.27 | 40.0% | 40.6% |
| 2022 | 119.07 | 32.21 | 22.90 | 58.14 | 19.2% | 48.8% |
| 2023 | 134.00 | 40.89 | 38.56 | 44.70 | 28.8% | 33.4% |
| 2024 | 150.65 | 20.42 | 24.79 | 50.59 | 16.5% | 33.6% |
| **2025** | **160.08** | **7.51** | **-3.15** | **63.53** | **-2.0%** | **39.7%** |

拆解 2025 年捷克单体报表，有几个容易被误读的细节：
1. **表观利润骤降并非单一因素**：2025 年单体营收增长 `+6.3%`，EBIT 大降 `-63.2%`，EBITDA 由 `22.02` 亿降至 `9.18` 亿，且净财务成本由 `-8.10` 亿（净收益）翻转为 `+10.78` 亿（净支出），导致净利润转亏（`-3.15` 亿）；
2. **现金流结构需审慎拆解**：2025 年高达 `63.53` 亿 CZK 的经营现金流中，**营运资本变动贡献了 66.72 亿**（折旧摊销仅 `1.67` 亿），同期投资现金流为 `-102.73` 亿，账面现金同比减少 `-79.3%`。因此，既不能把营运资本变动全部乐观地解读为订阅预收款，也不能把利润下滑简单全部归咎于 AI 投入。

### 2.2 生态壁垒与获客漏斗的本质差异

JetBrains 公布的生态基本盘非常扎实：全球活跃用户 **1,250 万+**、2024 年付费客户约 **320 万**、覆盖 **88 家财富 100 强企业**、学生免费账户 **100 万+**、高校课堂合作 **3,608 个**、员工 **2,600+**。其商业机制也非常克制且注重长期复利——连续订阅最高享 **40% 忠诚折扣**，符合条件的用户保留永久旧版本使用权（Perpetual Fallback License）。

在 AI 转型上，JetBrains 采取「自研 + 开放」并行策略：自研代码小模型 **Mellum**、编程智能体 **Junie** 与 **AI Assistant**，同时接入第三方大模型。2025Q4 活跃 AI 付费用户同比大增 **+240%**，但同样未披露独立的 AI 盈亏表。

对比两家公司的获客逻辑与用户经济性，就能理解为何营销费用率相差数倍：
- **万兴科技漏斗**：`广告 / SEO / 渠道买量 → 访问试用 → 购买订阅 → 续费及 AI 积分`（必须持续花钱维持漏斗顶部水流）；
- **JetBrains 漏斗**：`教育校园 / 开源社区 → 个人开发者养成习惯 → 带入企业批量采购 → 生态口碑裂变`。

用一个简单的**示例模型**理解付费意愿（非真实调研数据）：假设某专业开发者每月借助工具节省 10 小时，每小时人力成本 50 美元，月度产出价值为 **500 美元**；某大众创作者同样省 10 小时，每小时时间价值 10 美元，月度价值为 **100 美元**。面对同样 **30 美元/月** 的订阅价，前者的价值成本比高达 **16.7 倍**，后者仅 **3.3 倍**——这就是「生产力工具」与「轻度创意工具」在定价权和续费率上的底层分野。

当然，JetBrains 也面临严峻的范式挑战：**Coding Agent 正在威胁传统 IDE 的中心地位**（正如自然语言视频生成正在威胁万兴的传统时间轴剪辑）。对两家公司而言，AI 既是寻找增量的进攻投资，更是保卫核心入口的防守投入。

---

## 三、加入 Adobe：工业标准与工作流护城河的现金牛真相

当把 **Adobe** 放入同一张对比表时，软件行业「顶级护城河」的财务长相便一览无遗：Adobe 掌握全球专业创意文件标准与企业级数字内容工作流，JetBrains 掌握专业开发生态，万兴则位于大众创意分发层。

### 3.1 Adobe 五年 GAAP 财务表现（亿美元）

| 财年 | 收入 | 营业利润 | 净利润 | 经营现金流 | 净利率 | 经营现金流率 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| FY2021 | 157.85 | 58.02 | 48.22 | 72.30 | 30.5% | 45.8% |
| FY2022 | 176.06 | 60.98 | 47.56 | 78.38 | 27.0% | 44.5% |
| FY2023 | 194.09 | 66.50 | 54.28 | 73.02 | 28.0% | 37.6% |
| FY2024* | 215.05 | 67.41 | 55.60 | 80.56 | 25.9% | 37.5% |
| **FY2025** | **237.69** | **87.06** | **71.30** | **100.31** | **30.0%** | **42.2%** |

*\*注：FY2024 营业利润包含 10 亿美元 Figma 收购终止费；剔除该一次性支出后，营业利润率约 **36%**，与前后年份高度一致。*

### 3.2 三家公司横向对比：增速相近，赚钱效率却天壤之别

如果只看 2021–2025 年的营收增长指数（以 2021 = 100 计），三家公司的五年复合增速（CAGR）竟然非常接近：**JetBrains 约 12.7%、Adobe 约 10.8%、万兴约 10.5%**（采用更正后的万兴营收指数）。

<figure class="saas-fig">
  <figcaption>图 2｜三家公司五年营收成长指数对比 <small>2021 = 100｜五年 CAGR 均在 10.5%–12.7% 区间</small></figcaption>
  <svg viewBox="0 0 680 240" role="img" aria-label="Adobe、JetBrains、万兴科技 2021 至 2025 年营收成长指数折线图">
    <line class="saas-grid" x1="56" y1="30" x2="640" y2="30" stroke-dasharray="3,3" />
    <line class="saas-grid" x1="56" y1="80" x2="640" y2="80" stroke-dasharray="3,3" />
    <line class="saas-grid" x1="56" y1="130" x2="640" y2="130" stroke-dasharray="3,3" />
    <line class="saas-axis" x1="56" y1="180" x2="640" y2="180" />
    <text class="saas-lbl" x="48" y="34" text-anchor="end">170</text>
    <text class="saas-lbl" x="48" y="84" text-anchor="end">145</text>
    <text class="saas-lbl" x="48" y="134" text-anchor="end">120</text>
    <text class="saas-lbl" x="48" y="184" text-anchor="end">95</text>
    <text class="saas-lbl" x="90" y="202" text-anchor="middle">2021</text>
    <text class="saas-lbl" x="220" y="202" text-anchor="middle">2022</text>
    <text class="saas-lbl" x="350" y="202" text-anchor="middle">2023</text>
    <text class="saas-lbl" x="480" y="202" text-anchor="middle">2024</text>
    <text class="saas-lbl" x="610" y="202" text-anchor="middle">2025</text>
    <!-- y = 180 - (val - 95) * 2 -->
    <!-- JetBrains: 100->170, 120->130, 135->100, 151.8->66.4, 161.3->47.4 -->
    <polyline fill="none" stroke="#2d7a5b" stroke-width="2.6" points="90,170 220,130 350,100 480,66.4 610,47.4" />
    <circle cx="90" cy="170" r="3.5" fill="#2d7a5b" /><circle cx="220" cy="130" r="3.5" fill="#2d7a5b" />
    <circle cx="350" cy="100" r="3.5" fill="#2d7a5b" /><circle cx="480" cy="66.4" r="3.5" fill="#2d7a5b" />
    <circle cx="610" cy="47.4" r="4" fill="#2d7a5b" />
    <text class="saas-val" x="618" y="46" fill="#2d7a5b">161.3</text>
    <!-- Adobe: 100->170, 111.5->147, 123->124, 136.2->97.6, 150.6->68.8 -->
    <polyline fill="none" stroke="#326b91" stroke-width="2.6" points="90,170 220,147 350,124 480,97.6 610,68.8" />
    <circle cx="90" cy="170" r="3.5" fill="#326b91" /><circle cx="220" cy="147" r="3.5" fill="#326b91" />
    <circle cx="350" cy="124" r="3.5" fill="#326b91" /><circle cx="480" cy="97.6" r="3.5" fill="#326b91" />
    <circle cx="610" cy="68.8" r="4" fill="#326b91" />
    <text class="saas-val" x="618" y="66" fill="#326b91">150.6</text>
    <!-- 万兴: 100->170, 114.7->140.6, 143.9->82.2, 139.9->90.2, 148.9->72.2 -->
    <polyline fill="none" stroke="#a34a2a" stroke-width="2.4" stroke-dasharray="6,3" points="90,170 220,140.6 350,82.2 480,90.2 610,72.2" />
    <circle cx="90" cy="170" r="3.5" fill="#a34a2a" /><circle cx="220" cy="140.6" r="3.5" fill="#a34a2a" />
    <circle cx="350" cy="82.2" r="3.5" fill="#a34a2a" /><circle cx="480" cy="90.2" r="3.5" fill="#a34a2a" />
    <circle cx="610" cy="72.2" r="4" fill="#a34a2a" />
    <text class="saas-val" x="618" y="84" fill="#a34a2a">148.9</text>
  </svg>
  <div class="saas-legend">
    <span><i class="saas-dot" style="background:#2d7a5b"></i>JetBrains（捷克单体，CAGR ~12.7%）</span>
    <span><i class="saas-dot" style="background:#326b91"></i>Adobe（合并 GAAP，CAGR ~10.8%）</span>
    <span><i class="saas-dot" style="background:#a34a2a"></i>万兴科技（合并，CAGR ~10.5%）</span>
  </div>
</figure>

但一旦拆开 **2025 年盈利质量与费用结构**，差距触目惊心：

| 2025 年核心指标 | Adobe（合并 GAAP） | JetBrains（捷克单体） | 万兴科技（合并） |
| :--- | ---: | ---: | ---: |
| 营收增速 | +10.5% | +6.3%（集团 +25.69%） | +6.5% |
| 营业利润率 | **+36.6%** | +4.7% | 负值 |
| 净利率 | **+30.0%** | -2.0% | -5.9% |
| 经营现金流率 | **+42.2%** | +39.7% | +1.4% |
| 销售/营销费用率 | 27.3% | 未分项同口径披露 | **57.1%** |
| 研发费用率 | 18.1% | 未分项同口径披露 | **28.2%** |

把每 100 元收入的流向画成水平拆解条，最能看清商业模式的本质差距：Adobe 卖出 100 元软件，扣完所有成本费用还能稳稳留下 **36.6 元营业利润**；而万兴科技卖出 100 元，仅成本、营销、研发、管理四项合计就花掉 **109.9 元**（未计其他损益）。

<figure class="saas-fig">
  <figcaption>图 3｜每 100 元收入去哪了？Adobe vs 万兴科技成本费用拆解 <small>2025 年口径（单位：元 / 每百元收入）</small></figcaption>
  <svg viewBox="0 0 680 185" role="img" aria-label="Adobe 与万兴科技每百元收入成本费用去向对比图">
    <!-- Scale: 100元 = 480px -> 1元 = 4.8px, start x = 100 -->
    <line class="saas-grid" x1="580" y1="22" x2="580" y2="148" stroke-dasharray="4,3" />
    <text class="saas-lbl" x="580" y="16" text-anchor="middle">100元盈亏线</text>

    <!-- Adobe: 成本10.7(51.4), 营销27.3(131.0), 研发18.1(86.9), 其他7.3(35.0), 营业利润36.6(175.7) -->
    <text class="saas-val" x="12" y="61">Adobe</text>
    <rect x="100" y="38" width="51.4" height="34" fill="#64748b" />
    <rect x="151.4" y="38" width="131.0" height="34" fill="#c9822b" />
    <rect x="282.4" y="38" width="86.9" height="34" fill="#326b91" />
    <rect x="369.3" y="38" width="35.0" height="34" fill="#94a3b8" />
    <rect x="404.3" y="38" width="175.7" height="34" fill="#2d7a5b" />
    <text x="125" y="59" text-anchor="middle" font-size="10" fill="#fff" font-weight="700">10.7</text>
    <text x="217" y="59" text-anchor="middle" font-size="10.5" fill="#fff" font-weight="700">营销 27.3</text>
    <text x="326" y="59" text-anchor="middle" font-size="10.5" fill="#fff" font-weight="700">研发 18.1</text>
    <text x="492" y="59" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">营业利润 36.6</text>

    <!-- 万兴: 成本10(48), 营销57.1(274.1), 研发28.2(135.4), 管理14.6(70.1) -> 总109.9(527.5px) -->
    <text class="saas-val" x="12" y="121">万兴科技</text>
    <rect x="100" y="98" width="48.0" height="34" fill="#64748b" />
    <rect x="148.0" y="98" width="274.1" height="34" fill="#c9822b" />
    <rect x="422.1" y="98" width="135.4" height="34" fill="#326b91" />
    <rect x="557.5" y="98" width="70.1" height="34" fill="#a34a2a" />
    <text x="124" y="119" text-anchor="middle" font-size="10" fill="#fff" font-weight="700">10</text>
    <text x="285" y="119" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">营销费用 57.1</text>
    <text x="490" y="119" text-anchor="middle" font-size="10.5" fill="#fff" font-weight="700">研发 28.2</text>
    <text x="593" y="119" text-anchor="middle" font-size="10" fill="#fff" font-weight="700">管 14.6</text>
    <text class="saas-val" x="635" y="119" fill="#a34a2a">109.9</text>

    <text class="saas-lbl" x="12" y="168">注：万兴科技四项合计 109.9 元已超出百元收入线（未计其他损益）；Adobe 营业利润率稳定在 36.6%。</text>
  </svg>
  <div class="saas-legend">
    <span><i class="saas-dot" style="background:#64748b"></i>营业成本</span>
    <span><i class="saas-dot" style="background:#c9822b"></i>销售/营销费用</span>
    <span><i class="saas-dot" style="background:#326b91"></i>研发费用</span>
    <span><i class="saas-dot" style="background:#94a3b8"></i>其他/管理</span>
    <span><i class="saas-dot" style="background:#2d7a5b"></i>营业利润</span>
    <span><i class="saas-dot" style="background:#a34a2a"></i>超支管理费用</span>
  </div>
</figure>

### 3.3 Adobe FY2026 Q3：AI 推理成本同样在侵蚀巨头毛利

即使强如 Adobe，AI 带来的成本结构变化也在财报中露出了清晰信号。FY2026 Q3，Adobe 实现收入 **67.6 亿美元**（同比 `+13%`，部分增长来自 Semrush 收购），营业利润 `23.54` 亿美元（`+8.3%`），经营现金流 `25.2` 亿美元，总 ARR 达 `275` 亿美元（`+11.2%`）。其中 **AI-first ARR 超过 6.5 亿美元**（同比 `+150%` 以上），至少占总 ARR 的 **2.4%**（该口径不含全部间接 AI 带动收入，同样未披露独立盈利）。

但对比 FY2025 Q3 与 FY2026 Q3 的成本线：
- 总收入：`59.88 → 67.60` 亿美元（`+12.9%`）
- 订阅成本：`5.10 → 6.33` 亿美元（**+24%**）
- 总成本：`6.42 → 7.63` 亿美元（**+19%**）
- 毛利率：`89.28% → 88.71%`（小幅回落 57 bps）
- 营业利润率：`36.29% → 34.82%`（回落 147 bps）

原因与万兴如出一辙：**AI 托管、数据中心与持续推理费用增加**。区别在于，Adobe 拥有极厚的内容生态纵深来消化这部分成本：

> **Firefly / Stock**（合规素材生成）→ **Photoshop / Illustrator / Premiere**（专业制作标准）→ **Frame.io / Creative Cloud**（跨团队协作审片）→ **Experience Manager**（企业数字资产分发）→ **GenStudio / Analytics**（营销归因分析）

在资本配置上，Adobe FY2025 自由现金流达 `98.52` 亿美元、回购高达 `112.81` 亿美元；但 2026 前三季度股权激励（SBC）为 `15.82` 亿美元（约占经营现金流的 `20.7%`），评估真实股东回报时必须把 SBC 摊薄与回购对冲一并纳入考量。

### 3.4 估值赔率与研究优先级

按 11 月 27 日参考股价 `232.83` 美元计，Adobe 仅交易在约 **3.5 倍 PS**、FY26 指引 **GAAP PE 约 12.8 倍 / Non-GAAP PE 约 9.5 倍**；而仍在亏损的万兴科技 PS 却高达 **6.2 倍**（JetBrains 为私有公司无公开估值）。

以 Adobe 基准 EPS `18.145` 美元测算三年情景年化回报（公式：`三年目标价 = 18.145 × (1 + EPS增速)^3 × 退出PE`，情景测算非预测）：

| 未来 3 年 EPS 年化增速 | 退出 PE = 10x | 退出 PE = 15x | 退出 PE = 20x |
| :--- | ---: | ---: | ---: |
| **-10%（盈利受损）** | -17.2% / 年 | -5.2% / 年 | +4.4% / 年 |
| **0%（零增长守成）** | -8.0% / 年 | +5.3% / 年 | +15.9% / 年 |
| **+5%（温和增长）** | -3.4% / 年 | +10.6% / 年 | +21.7% / 年 |
| **+10%（稳健复利）** | +1.2% / 年 | +15.9% / 年 | +27.5% / 年 |

总结三家公司各自需要向市场证明的核心命题（且目前三家均缺乏独立 AI 损益披露）：
- **Adobe（研究优先级：高）**：只需证明现有超高盈利基本盘不被 AI 明显侵蚀，当前估值就已隐含不对称赔率；
- **JetBrains（研究优先级：中高）**：需证明 IDE 生态与 Coding Agent 组合在企业端仍有持续付费壁垒；
- **万兴科技（研究优先级：较低）**：必须先完成收入企稳、扣非扭亏与自由现金流转正三道硬门槛。

<div class="saas-model" id="val-calc">
  <div class="saas-model-head">
    <h3>交互测算一：三年目标回报与估值反推情景</h3>
    <div class="saas-tabs" role="tablist" aria-label="选择估值测算标的">
      <button type="button" class="saas-tab-btn is-active" data-target="wondershare">万兴科技（反推营收）</button>
      <button type="button" class="saas-tab-btn" data-target="adobe">Adobe（年化回报）</button>
    </div>
  </div>

  <div id="panel-ws">
    <div class="saas-controls">
      <div class="saas-ctrl">
        <label for="ws-ret">目标年化回报率 <output id="ws-ret-out">8%</output></label>
        <input id="ws-ret" type="range" min="0" max="25" step="1" value="8" />
      </div>
      <div class="saas-ctrl">
        <label for="ws-pe">3 年后退出 PE <output id="ws-pe-out">35x</output></label>
        <input id="ws-pe" type="range" min="15" max="65" step="5" value="35" />
      </div>
      <div class="saas-ctrl">
        <label for="ws-npm">稳态净利率假设 <output id="ws-npm-out">15%</output></label>
        <input id="ws-npm" type="range" min="5" max="25" step="1" value="15" />
      </div>
      <div class="saas-ctrl">
        <label for="ws-yrs">持有年数 <output id="ws-yrs-out">3 年</output></label>
        <input id="ws-yrs" type="range" min="2" max="5" step="1" value="3" />
      </div>
    </div>
    <div class="saas-metrics">
      <div class="saas-metric"><small>目标市值（基准 87.6 亿）</small><strong id="ws-mcap">110.35 亿</strong></div>
      <div class="saas-metric"><small>所需净利润</small><strong id="ws-ni">3.15 亿</strong></div>
      <div class="saas-metric"><small>所需营收体量</small><strong id="ws-rev">21.02 亿</strong></div>
      <div class="saas-metric"><small>隐含营收年复合增速</small><strong id="ws-cagr">+14.3%</strong></div>
    </div>
    <p class="saas-model-note">公式：目标市值 = 87.6 × (1 + r)^n；所需净利润 = 目标市值 / 退出 PE；所需营收 = 净利润 / 净利率（基准 TTM 营收 14.06 亿元）。</p>
  </div>

  <div id="panel-adbe" hidden>
    <div class="saas-controls">
      <div class="saas-ctrl">
        <label for="adbe-g">3 年 EPS 年化增速 <output id="adbe-g-out">+5%</output></label>
        <input id="adbe-g" type="range" min="-15" max="20" step="1" value="5" />
      </div>
      <div class="saas-ctrl">
        <label for="adbe-pe">3 年后退出 PE <output id="adbe-pe-out">15x</output></label>
        <input id="adbe-pe" type="range" min="8" max="25" step="1" value="15" />
      </div>
    </div>
    <div class="saas-metrics">
      <div class="saas-metric"><small>基准股价 / EPS</small><strong>$232.83 / $18.15</strong></div>
      <div class="saas-metric"><small>第 3 年预测 EPS</small><strong id="adbe-eps3">$21.00</strong></div>
      <div class="saas-metric"><small>第 3 年目标股价</small><strong id="adbe-px3">$315.08</strong></div>
      <div class="saas-metric"><small>3 年年化回报（CAGR）</small><strong id="adbe-cagr">+10.6%</strong></div>
    </div>
    <p class="saas-model-note">公式：第 3 年股价 = 18.145 × (1 + EPS 增速)^3 × 退出 PE；年化回报 = (目标股价 / 232.83)^(1/3) - 1。情景测算不构成收益承诺。</p>
  </div>
</div>

---

## 四、SaaS 软件的终局：从「按席位卖工具」走向「按结果交付服务」

从这三家公司的财务压力出发，我们可以提炼出一个更底层的行业判断：

> **SaaS 的终局不是软件消失，而是软件从「提供工具（Software as a Service）」转向「交付结果（Service as Software）」。行业价值的锚点，正在从界面（UI）、功能清单和人头席位，加速迁移至数据、工作流、执行权限与可验收结果。**

### 4.1 商业范式的四个演进阶段与成本倒挂

软件业正走过四代商业范式：
1. **本地授权（On-Premise License）**：一次性购买工具所有权；
2. **SaaS 订阅**：按人头席位购买云端持续使用权；
3. **Copilot 时代**：作为副驾驶提升人类操作效率，但仍依附于原有界面与席位；
4. **Agent 时代**：围绕业务目标拆解任务、调用工具并直接交付可验收结果。

这一跃迁带来了极其深刻的双重成本重构：
- **开发成本断崖式下降 → 功能迅速同质化**（写一个漂亮 UI 或单点工具的门槛大幅降低）；
- **交付成本结构性上升 → 吞噬传统软件超高毛利**（Agent 每次执行都需要消耗模型推理、外部工具调用、失败重试、结果验证以及异常情况下的人工兜底成本）。

同时，用户入口不再局限于传统 GUI，而是扩展到自然语言、API 与跨系统 Agent（但 GUI 不会完全消亡，在高精度专业编辑、审片校验与高风险决策环节仍具不可替代性）。

### 4.2 席位经济的数学冲击：混合定价与新利润公式

用一个直观的算例看「按席位收费」为何会被 AI 挤压：
- **AI 之前**：客户购买 `100` 个席位 × `50` 美元/月 = **`5,000` 美元/月**；
- **AI 之后**：自动化让客户只需保留 `20` 个审核席位（`20 × 50 = 1,000` 美元），其余工作由 Agent 完成（假设每月执行 `10,000` 次任务 × `0.30` 美元/次 = `3,000` 美元），合计仅 **`4,000` 美元/月（收入下降 20%）**；
- 在其他条件不变且暂不计成本的前提下，软件商必须将任务单价至少提升至 **`0.40` 美元/次**，才能守住原来的 `5,000` 美元月收入。

更关键的是利润方程的改写：

<div class="saas-formula">传统 SaaS 利润 = N × P - F - N × C（其中传统边际交付成本 C ≈ 0）</div>

<div class="saas-formula">Agent 单任务贡献毛利 = 任务收入 - 推理成本 - 工具执行成本 - 验证成本 - 人工兜底成本</div>

未来更可能形成 **「基础平台订阅 + 用量计费 + 可验收结果分成」的混合定价模型**。

<div class="saas-model" id="seat-calc">
  <div class="saas-model-head">
    <h3>交互测算二：席位压缩 vs 任务计费与单任务贡献毛利</h3>
  </div>
  <div class="saas-controls">
    <div class="saas-ctrl">
      <label for="st-old">原付费席位数（$50/席） <output id="st-old-out">100 席</output></label>
      <input id="st-old" type="range" min="20" max="300" step="10" value="100" />
    </div>
    <div class="saas-ctrl">
      <label for="st-new">AI 后保留席位数 <output id="st-new-out">20 席</output></label>
      <input id="st-new" type="range" min="0" max="150" step="5" value="20" />
    </div>
    <div class="saas-ctrl">
      <label for="st-tasks">月度 Agent 完成任务数 <output id="st-tasks-out">10,000 次</output></label>
      <input id="st-tasks" type="range" min="2000" max="30000" step="1000" value="10000" />
    </div>
    <div class="saas-ctrl">
      <label for="st-price">单任务收费价格 <output id="st-price-out">$0.30</output></label>
      <input id="st-price" type="range" min="0.05" max="1.00" step="0.05" value="0.30" />
    </div>
    <div class="saas-ctrl">
      <label for="st-cost">单任务综合成本（推理+验证+兜底） <output id="st-cost-out">$0.12</output></label>
      <input id="st-cost" type="range" min="0.02" max="0.60" step="0.02" value="0.12" />
    </div>
  </div>
  <div class="saas-metrics">
    <div class="saas-metric"><small>原月收入 / 新月收入</small><strong id="st-rev">$5,000 → $4,000</strong></div>
    <div class="saas-metric"><small>月收入变化幅度</small><strong id="st-chg">-20.0%</strong></div>
    <div class="saas-metric"><small>保平所需任务单价</small><strong id="st-be">$0.40 / 次</strong></div>
    <div class="saas-metric"><small>任务部分月贡献毛利</small><strong id="st-gm">$1,800 (60%)</strong></div>
  </div>
  <p class="saas-model-note">说明：保平任务单价指「仅维持原收入不变」所需的最低任务定价（未含变动成本）；若综合成本逼近单价，收入增长也不等于健康利润增长。</p>
</div>

### 4.3 AI 时代的五层产业架构与壁垒排序

未来的企业软件栈正演变为五个清晰层次，价值分配取决于你掌握的是「浅层交互界面」还是「深层记录与执行权限」：

<figure class="saas-fig">
  <figcaption>图 4｜AI 时代软件五层产业架构与价值分布 <small>从人类目标设定到底层算力基础设施</small></figcaption>
  <div class="saas-arch">
    <div class="saas-layer">
      <strong>第 5 层｜人类与企业决策层（目标 · 预算 · 约束 · 结果验收）</strong>
      <span>定义 KPI、合规边界、预算上限，并对高风险结果执行最终签核。</span>
    </div>
    <div class="saas-layer-arrow" aria-hidden="true">↓</div>
    <div class="saas-layer">
      <strong>第 4 层｜Agent 入口与跨系统编排（System of Orchestration）</strong>
      <span>理解意图、拆解任务、调度子 Agent 与验证输出；代表如 Microsoft、ServiceNow。</span>
    </div>
    <div class="saas-layer-arrow" aria-hidden="true">↕</div>
    <div class="saas-layer">
      <strong>第 3 层｜业务 Agent、企业规则与专业工具（工作流执行层）</strong>
      <span>封装行业 Know-How、审批流与专业编辑/工程环境；单纯浅层交互入口（System of Engagement）替代风险最高。</span>
    </div>
    <div class="saas-layer-arrow" aria-hidden="true">↕</div>
    <div class="saas-layer">
      <strong>第 2 层｜核心记录与交易权限系统（System of Record / System of Action）</strong>
      <span>CRM、ERP、数据仓库、支付、电商与资产管理（如 SAP、Oracle、Salesforce、Shopify、Stripe）；手握真实数据与交易写入权限，壁垒极深。</span>
    </div>
    <div class="saas-layer-arrow" aria-hidden="true">↕</div>
    <div class="saas-layer">
      <strong>第 1 层｜智能与算力底座（System of Intelligence &amp; Cloud Infra）</strong>
      <span>基础大模型（OpenAI、Anthropic 等）、GPU、云计算、存储与网络基础设施。</span>
    </div>
  </div>
</figure>

核心护城河归结为四个关键词：**Data（专有业务数据）、Permission（真实系统写入与交易执行权限）、Workflow（深度嵌合的复杂流程）、Distribution（低成本可持续分发）**。拥有「直接执行并承担责任的权限」，与仅仅「在对话框里给出建议」，两者的商业定价权完全不在同一量级。

据此可以对各类软件的**定性竞争风险从高到低**排序（注：反映替代与毛利压缩压力，并非倒闭概率）：
1. **最高风险**：格式转换与单功能小工具、无壁垒的大模型套壳应用
2. **高风险**：简单静态报表工具、重买量的大众轻度创意工具
3. **中等风险**：专业开发与设计工具（取决于能否把生态无缝迁入 Agent 工作流）
4. **较低风险**：深度垂直行业工作流软件
5. **最低风险**：核心记录与交易系统（ERP/CRM/电商）、支付/身份/安全等底层基础设施

### 4.4 三家公司的转型路径与新估值指标

回到本文的三位主角，AI 时代它们各自必须完成的转型分别是：
- **Adobe**：从单点创意编辑工具 → 企业级内容供应链与营销归因工作流；
- **JetBrains**：从代码编辑器（IDE）→ 自主软件工程平台与企业级研发治理；
- **万兴科技**：从通用视频剪辑工具 → 垂直场景的视频与广告素材成果交付（若长期停留在「外采第三方模型 + 包装界面 + 卖积分」，毛利大概率持续被上下游双向压缩）。

对二级市场投资者而言，除了传统的 **ARR、NRR、CAC、LTV、Rule of 40**，评估 AI 时代软件公司还必须新增七个「结果经济」指标：
- **成功任务成本（Cost per Successful Task）**
- **端到端自动完成率（Autonomous Completion Rate）**
- **人工介入与兜底成本（Human-in-the-Loop Cost）**
- **单任务贡献毛利（Task Contribution Margin）**
- **结果留存率（Outcome Retention）**
- **核心工作流覆盖度（Workflow Coverage）**
- **客户创造价值捕获率（Value Capture Ratio）**

记住一条铁律：**在推理成本刚性存在的世界里，单纯的收入增长绝不等于健康的利润增长。**

### 4.5 给独立开发者与 Micro SaaS 的实战启示

对于具备**数据科学背景**、聚焦 **DTC 电商**、希望打造稳定现金流（例如月利润 3 万元级副业）的独立开发者，上述终局推演指向一条非常清晰的选品原则：**避开通用对话和通用生成工具，死磕「高价值、高频重复、结果可量化验收」的业务闭环任务。**

| 应该避开的「通用工具陷阱」 | 值得切入的「可验收结果服务」 |
| :--- | :--- |
| 通用 Text-to-SQL 生成器 | **自动电商经营异常根因定位**（直接定位转化/客单/流量异动源头） |
| 通用 BI 报表生成器 | **每周经营分析与结论交叉验证**（给出可执行的归因与动作清单） |
| 通用营销邮件写作工具 | **EDM 实验设计与增量收入评估**（闭环验证真实增量 GMV） |
| 通用 SEO 文章生成器 | **SEO 流量下跌定位与技术修复闭环**（从异常发现到修复追踪） |
| 通用 Chat-with-Data 对话框 | **数据质量异常监控与自动修复验证**（守护指标口径可信度） |
| 通用 AI 视频生成工具 | **垂直行业广告素材交付与 ROI 追踪**（与投放转化数据直接挂钩） |

### 4.6 未来 5–10 年的终局假设

综合推演，未来 5–10 年软件行业大概率出现五项结构性变化（以下为推演假设，而非已证实必然趋势）：
1. 软件可实现的功能总量大幅增加，但单点功能的开发成本与市场售价持续走低；
2. 缺乏数据与工作流黏性的纯工具型 SaaS 生存难度显著上升；
3. 企业专有业务数据、审批流与系统写入权限的相对价值持续抬升；
4. 软件预算不再局限于传统 IT 工具开支，而是开始向部分**人力外包与专业服务预算**扩张——即从 *Software as a Service* 演变为 *Service as Software*；
5. 传统按席位订阅、按用量计费与按结果收费不会瞬间互相取代，而是将在很长一段时间内形成混合共存的格局。

---

## 五、原始资料与分析局限

### 原始公告与数据来源
- 万兴科技 2026 年三季报：[巨潮资讯 PDF](https://static.cninfo.com.cn/finalpage/2026-10-28/1225627881.PDF)
- 万兴科技 2026 年半年报：[巨潮资讯 PDF](https://static.cninfo.com.cn/finalpage/2026-08-24/1225490024.PDF)
- 万兴科技 2025 年年报：[新浪财经公告](https://vip.stock.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?id=12225644&stockid=300624)
- JetBrains 官方年度报告：[JetBrains Annual Report 2026](https://www.jetbrains.com/lp/annualreport-2026/)
- JetBrains 历史财务数据整理：[Helgi Library](https://www.helgilibrary.com/companies/jetbrains)
- Adobe FY2025 10-K：[SEC EDGAR](https://www.sec.gov/Archives/edgar/data/796343/000079634326000003/adbe-20251128.htm)
- Adobe FY2026 Q3 10-Q：[SEC EDGAR](https://www.sec.gov/Archives/edgar/data/796343/000079634326000156/adbe-20260828.htm)

### 口径边界与局限提醒
1. 原讨论中部分衍生比率、区间估算或第三方整理数据未逐一重新审计核对，实盘研究请以最新原始财报为准；
2. 三家公司的财年截止日、季度口径以及 JetBrains 捷克单体与全球合并口径存在天然差异，横向比较重在观察商业模式结构而非小数点级精确对齐；
3. 三家公司目前均未完整披露 AI 业务的独立收入、独立毛利率与独立营业利润，AI 真实经济性仍需后续财报持续检验；
4. 文中所有估值模型、情景年化回报、风险排序及拐点阈值均属于框架性研究假设。

<script is:inline>
  (function () {
    const tabBtns = document.querySelectorAll('#val-calc .saas-tab-btn');
    const panelWs = document.getElementById('panel-ws');
    const panelAdbe = document.getElementById('panel-adbe');

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        tabBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const isWs = btn.getAttribute('data-target') === 'wondershare';
        if (panelWs) panelWs.hidden = !isWs;
        if (panelAdbe) panelAdbe.hidden = isWs;
      });
    });

    function updateWs() {
      const r = Number(document.getElementById('ws-ret')?.value || 8) / 100;
      const pe = Number(document.getElementById('ws-pe')?.value || 35);
      const npm = Number(document.getElementById('ws-npm')?.value || 15) / 100;
      const yrs = Number(document.getElementById('ws-yrs')?.value || 3);
      const baseCap = 87.6;
      const baseRev = 14.06;

      const targetCap = baseCap * Math.pow(1 + r, yrs);
      const needNi = targetCap / pe;
      const needRev = needNi / npm;
      const revCagr = (Math.pow(needRev / baseRev, 1 / yrs) - 1) * 100;

      const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
      set('ws-ret-out', `${Math.round(r * 100)}%`);
      set('ws-pe-out', `${pe}x`);
      set('ws-npm-out', `${Math.round(npm * 100)}%`);
      set('ws-yrs-out', `${yrs} 年`);
      set('ws-mcap', `${targetCap.toFixed(2)} 亿`);
      set('ws-ni', `${needNi.toFixed(2)} 亿`);
      set('ws-rev', `${needRev.toFixed(2)} 亿`);
      set('ws-cagr', `${revCagr >= 0 ? '+' : ''}${revCagr.toFixed(1)}%`);
    }

    function updateAdbe() {
      const g = Number(document.getElementById('adbe-g')?.value || 5) / 100;
      const pe = Number(document.getElementById('adbe-pe')?.value || 15);
      const basePx = 232.83;
      const baseEps = 18.145;

      const eps3 = baseEps * Math.pow(1 + g, 3);
      const px3 = eps3 * pe;
      const cagr = (Math.pow(px3 / basePx, 1 / 3) - 1) * 100;

      const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
      set('adbe-g-out', `${g >= 0 ? '+' : ''}${Math.round(g * 100)}%`);
      set('adbe-pe-out', `${pe}x`);
      set('adbe-eps3', `$${eps3.toFixed(2)}`);
      set('adbe-px3', `$${px3.toFixed(2)}`);
      set('adbe-cagr', `${cagr >= 0 ? '+' : ''}${cagr.toFixed(1)}%`);
    }

    function updateSeat() {
      const oldSeats = Number(document.getElementById('st-old')?.value || 100);
      const newSeats = Number(document.getElementById('st-new')?.value || 20);
      const tasks = Number(document.getElementById('st-tasks')?.value || 10000);
      const price = Number(document.getElementById('st-price')?.value || 0.3);
      const cost = Number(document.getElementById('st-cost')?.value || 0.12);

      const oldRev = oldSeats * 50;
      const taskRev = tasks * price;
      const newRev = newSeats * 50 + taskRev;
      const chg = oldRev > 0 ? ((newRev - oldRev) / oldRev) * 100 : 0;
      const needTaskRev = Math.max(0, oldRev - newSeats * 50);
      const bePrice = tasks > 0 ? needTaskRev / tasks : 0;
      const taskGm = tasks * (price - cost);
      const taskGmPct = taskRev > 0 ? (taskGm / taskRev) * 100 : 0;

      const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
      set('st-old-out', `${oldSeats} 席`);
      set('st-new-out', `${newSeats} 席`);
      set('st-tasks-out', `${tasks.toLocaleString()} 次`);
      set('st-price-out', `$${price.toFixed(2)}`);
      set('st-cost-out', `$${cost.toFixed(2)}`);
      set('st-rev', `$${oldRev.toLocaleString()} → $${Math.round(newRev).toLocaleString()}`);
      set('st-chg', `${chg >= 0 ? '+' : ''}${chg.toFixed(1)}%`);
      set('st-be', `$${bePrice.toFixed(2)} / 次`);
      set('st-gm', `$${Math.round(taskGm).toLocaleString()} (${taskGmPct.toFixed(0)}%)`);
    }

    ['ws-ret', 'ws-pe', 'ws-npm', 'ws-yrs'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', updateWs);
    });
    ['adbe-g', 'adbe-pe'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', updateAdbe);
    });
    ['st-old', 'st-new', 'st-tasks', 'st-price', 'st-cost'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', updateSeat);
    });

    updateWs();
    updateAdbe();
    updateSeat();
  })();
</script>
