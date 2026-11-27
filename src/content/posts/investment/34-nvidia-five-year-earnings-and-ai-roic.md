---
title: 'NVIDIA 五年财报复盘：千亿单季收入背后，AI 产业链的资本回报率经得起检验吗？'
date: '2026-11-27'
description: '横向对比 NVIDIA 过去五年 Q2→Q3 财报，拆解利润与现金流背离、4920 亿美元长期支出承诺，并交叉检验 Microsoft、Google、Amazon、Meta、Oracle、CoreWeave 等下游客户的支付能力与全产业链 ROIC。'
keywords: [NVIDIA, 英伟达财报, AI资本支出, ROIC, WACC, 自由现金流, 数据中心, 云厂商CapEx, 价值投资, 财报分析]
tags: [价值投资, AI投资, 财报分析, 半导体, 企业分析, 资本回报率]
author: DoggyDad
category: investment
recommendedFor: 关注 NVIDIA、AI 基础设施资本开支周期以及产业链长期 ROIC 的投资者与基本面研究员
rating: 4.5
takeaways:
  - NVIDIA 主营业务尚未出现收入见顶迹象，但 Q4 指引剔除额外一周后标准化每周营业利润可能微降，边际盈利效率成为首个领先预警信号。
  - 拉长至前九个月，NVIDIA 现金创造效率有所下降，同时应收账款、长期债务、股权投资及 4,920 亿美元供应链与租赁承诺大幅扩张，商业模式正向更重的资本承诺演进。
  - 下游六家核心算力采购企业中，最新季度仅 Microsoft 的经营现金流能完全覆盖资本支出，产业链利润高度集中于上游，而折旧、利息与利用率风险更多由下游承担。
  - 公开财报已证明 AI 存在真实需求与收入增长，但尚不足以独立验证大规模 AI 资本投入的全生命周期 ROIC 持续高于 WACC；文末内置两个可交互模型可自行测算资本回收门槛与项目 NPV。
---

> **研究说明：** 本文整理自围绕 NVIDIA 财报展开的五轮连续深度问答，涵盖五年同期对比、经营杠杆与现金流拆解、核心下游客户财务承受力、产业链健康度压力测试以及长期资本回报率（ROIC）验证框架。文中保留原论证口径、全部图表与两个可交互测算模型；具体 2026 年最新财务数字、管理层变动、下游财务披露及 LSEG 研究均需以官方最新公告独立核验。除另有注明外，金额单位均为**亿美元**；本文为基本面研究笔记，不构成投资建议。

<style>
  .nv-fig {
    margin: 1.5rem 0 2rem;
    padding: 1.15rem 1.25rem;
    border: 1px solid var(--color-border, #d5dee7);
    border-radius: 10px;
    background: var(--color-surface-raised, var(--color-surface, #fff));
    color: var(--color-text, #172636);
    break-inside: avoid;
  }
  .nv-fig figcaption {
    font-weight: 700;
    font-size: 1rem;
    color: var(--color-heading, currentColor);
    margin-bottom: 0.75rem;
  }
  .nv-fig figcaption small {
    font-weight: 400;
    font-size: 0.78rem;
    color: var(--color-text-muted, #64748b);
    margin-left: 0.35rem;
  }
  .nv-fig svg {
    display: block;
    width: 100%;
    height: auto;
    fill: currentColor;
    overflow: visible;
  }
  .nv-fig .nv-grid-line {
    stroke: var(--color-border, #e2e8f0);
  }
  .nv-fig .nv-axis-line {
    stroke: var(--color-text-muted, #94a3b8);
  }
  .nv-fig .nv-ref-line {
    stroke: var(--color-heading, #334155);
  }
  .nv-fig .nv-box-fill {
    fill: color-mix(in srgb, #78a633 12%, var(--color-surface-raised, #ffffff));
    stroke: #78a633;
  }
  .nv-vertical {
    max-width: 520px;
    margin: 0.5rem auto 0.25rem;
    text-align: center;
  }
  .nv-node {
    border: 1px solid var(--color-border, #b3c4d1);
    background: color-mix(in srgb, var(--color-accent, #326b91) 8%, transparent);
    padding: 0.75rem 0.9rem;
    border-radius: 8px;
    text-align: center;
    margin: 0.35rem 0;
  }
  .nv-node small {
    display: inline-block;
    margin-top: 0.2rem;
    font-size: 0.8rem;
    color: var(--color-text-muted, #52677a);
  }
  .nv-arrow {
    text-align: center;
    color: var(--color-text-muted, #52677a);
    font-weight: 700;
    line-height: 1.2;
  }
  .nv-cols {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.15rem;
    margin-top: 0.5rem;
  }
  .nv-cols > div > b {
    display: block;
    margin-bottom: 0.45rem;
    color: var(--color-heading, currentColor);
  }
  .nv-cols small {
    display: block;
    margin-top: 0.45rem;
    font-size: 0.78rem;
    color: var(--color-text-muted, #52677a);
  }
  .nv-model label {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.88rem;
    margin-top: 0.65rem;
    color: var(--color-text, currentColor);
  }
  .nv-model output {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-weight: 700;
    color: var(--color-heading, currentColor);
  }
  .nv-model input[type='range'] {
    width: 100%;
    margin-top: 0.2rem;
    accent-color: #326b91;
    cursor: pointer;
  }
  .nv-model select {
    margin-top: 0.3rem;
    padding: 0.35rem 0.6rem;
    border: 1px solid var(--color-border, #cbd5e1);
    border-radius: 6px;
    background: var(--color-surface, transparent);
    color: var(--color-text, currentColor);
    font-size: 0.88rem;
  }
  .nv-results {
    font-weight: 700;
    font-size: 0.98rem;
    line-height: 1.6;
    padding: 0.85rem 1rem;
    border-radius: 8px;
    border-left: 3px solid #326b91;
    background: color-mix(in srgb, #326b91 10%, transparent);
    color: var(--color-heading, currentColor);
    margin: 0.9rem 0 0.7rem;
  }
  .nv-flowrow {
    font-size: 0.82rem;
    display: flex;
    align-items: center;
    margin: 0.32rem 0;
    font-variant-numeric: tabular-nums;
  }
  .nv-flowbar {
    height: 11px;
    background: #326b91;
    display: inline-block;
    border-radius: 3px;
    margin: 0 0.55rem;
  }
  .nv-model > small {
    display: block;
    margin-top: 0.6rem;
    font-size: 0.78rem;
    line-height: 1.55;
    color: var(--color-text-muted, #52677a);
  }
  @media (max-width: 650px) {
    .nv-fig { padding: 0.9rem; }
    .nv-cols { grid-template-columns: 1fr; gap: 0.9rem; }
  }
</style>

## 一、最新季度财报与过去五年同期比较

> **核心问题：** 查看 NVIDIA 最新的季度财报，并横向对比过去 5 年同期（Q2 → Q3）的环比与同比增长，排除季节性干扰，看清增速与结构变化。

截至 2026 年 11 月 27 日，NVIDIA 最新财报为 FY2027 Q3（报告期截至 2026 年 10 月 25 日）。下文采用 FY2022—FY2027 共六个财年的 Q3 数据，并同步对比各财年 Q2 → Q3 的环比表现。

### 1.1 最新季度核心表现

| 指标 | 数值（亿美元） | 变化 |
| --- | ---: | --- |
| 季度营业收入 | 1,158.44 | 同比 +103%，环比 +20% |
| 数据中心收入 | 1,076.00 | 同比 +110%，环比 +21% |
| 上季度营业收入 | 962.00 | FY2027 Q2 |
| 数据中心营收占比 | 92.9% | 主营业务高度集中于 AI 基础设施 |

**初步判断：NVIDIA 目前并未出现明显的收入增长拐点向下。** 在单季收入已超过千亿美元的体量下，仍维持 20% 左右的环比增速，绝对收入增量超过过去绝大多数季度。但真正值得拆解的是：**营收增长、主营业务利润增长与现金流增长是否同步。**

### 1.2 过去五年同期：Q2 → Q3 收入与增速

| 财年 | 自然年 | Q2 收入 | Q3 收入 | 环比 | 同比 | 环比增量 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| FY2022 | 2021 | 65.07 | 71.03 | +9% | +50% | 5.96 |
| FY2023 | 2022 | 67.04 | 59.31 | -12% | -17% | -7.73 |
| FY2024 | 2023 | 135.07 | 181.20 | +34% | +206% | 46.13 |
| FY2025 | 2024 | 300.40 | 350.82 | +17% | +94% | 50.42 |
| FY2026 | 2025 | 467.43 | 570.06 | +22% | +62% | 102.63 |
| FY2027 | 2026 | 约 962.4 | 1,158.44 | +20% | +103% | 约 196 |

<figure class="nv-fig"><figcaption>历年 Q2、Q3 营业收入对比 <small>单位：亿美元</small></figcaption><svg viewBox="0 0 800 325" role="img" aria-label="历年 Q2、Q3 营业收入对比" xmlns="http://www.w3.org/2000/svg"><path class="nv-grid-line" d="M62 255.0 H775"/><text x="54" y="259.0" text-anchor="end" font-size="12">0</text><path class="nv-grid-line" d="M62 196.75 H775"/><text x="54" y="200.75" text-anchor="end" font-size="12">289.6</text><path class="nv-grid-line" d="M62 138.5 H775"/><text x="54" y="142.5" text-anchor="end" font-size="12">579.2</text><path class="nv-grid-line" d="M62 80.25 H775"/><text x="54" y="84.25" text-anchor="end" font-size="12">868.8</text><path class="nv-grid-line" d="M62 22.0 H775"/><text x="54" y="26.0" text-anchor="end" font-size="12">1,158.4</text><path class="nv-axis-line" d="M62 255.0 H775"/><text x="121.4" y="275" text-anchor="middle" font-size="12">2021</text><text x="240.3" y="275" text-anchor="middle" font-size="12">2022</text><text x="359.1" y="275" text-anchor="middle" font-size="12">2023</text><text x="477.9" y="275" text-anchor="middle" font-size="12">2024</text><text x="596.8" y="275" text-anchor="middle" font-size="12">2025</text><text x="715.6" y="275" text-anchor="middle" font-size="12">2026</text><rect x="78.97" y="241.91" width="39.74" height="13.09" fill="#2474a4" rx="2"/><text x="98.84" y="236.91" text-anchor="middle" font-size="11">65.07</text><rect x="197.80" y="241.52" width="39.74" height="13.48" fill="#2474a4" rx="2"/><text x="217.67" y="236.52" text-anchor="middle" font-size="11">67.04</text><rect x="316.64" y="227.83" width="39.74" height="27.17" fill="#2474a4" rx="2"/><text x="336.51" y="222.83" text-anchor="middle" font-size="11">135.07</text><rect x="435.47" y="194.58" width="39.74" height="60.42" fill="#2474a4" rx="2"/><text x="455.34" y="189.58" text-anchor="middle" font-size="11">300.4</text><rect x="554.30" y="160.98" width="39.74" height="94.02" fill="#2474a4" rx="2"/><text x="574.17" y="155.98" text-anchor="middle" font-size="11">467.43</text><rect x="673.14" y="61.51" width="39.74" height="193.49" fill="#2474a4" rx="2"/><text x="693.01" y="56.51" text-anchor="middle" font-size="11">962</text><rect x="70" y="298" width="13" height="13" fill="#2474a4"/><text x="90" y="309" font-size="12">Q2</text><rect x="124.13" y="240.71" width="39.74" height="14.29" fill="#78a633" rx="2"/><text x="144.00" y="235.71" text-anchor="middle" font-size="11">71.03</text><rect x="242.96" y="243.07" width="39.74" height="11.93" fill="#78a633" rx="2"/><text x="262.83" y="238.07" text-anchor="middle" font-size="11">59.31</text><rect x="361.79" y="218.55" width="39.74" height="36.45" fill="#78a633" rx="2"/><text x="381.66" y="213.55" text-anchor="middle" font-size="11">181.2</text><rect x="480.63" y="184.44" width="39.74" height="70.56" fill="#78a633" rx="2"/><text x="500.50" y="179.44" text-anchor="middle" font-size="11">350.82</text><rect x="599.46" y="140.34" width="39.74" height="114.66" fill="#78a633" rx="2"/><text x="619.33" y="135.34" text-anchor="middle" font-size="11">570.06</text><rect x="718.29" y="22.00" width="39.74" height="233.00" fill="#78a633" rx="2"/><text x="738.16" y="17.00" text-anchor="middle" font-size="11">1,158.44</text><rect x="260" y="298" width="13" height="13" fill="#78a633"/><text x="280" y="309" font-size="12">Q3</text></svg></figure>

<figure class="nv-fig"><figcaption>历年 Q3 环比及同比增长率 <small>单位：%</small></figcaption><svg viewBox="0 0 800 325" role="img" aria-label="历年 Q3 环比及同比增长率" xmlns="http://www.w3.org/2000/svg"><path class="nv-grid-line" d="M62 255.0 H775"/><text x="54" y="259.0" text-anchor="end" font-size="12">-17</text><path class="nv-grid-line" d="M62 196.75 H775"/><text x="54" y="200.75" text-anchor="end" font-size="12">38.8</text><path class="nv-grid-line" d="M62 138.5 H775"/><text x="54" y="142.5" text-anchor="end" font-size="12">94.5</text><path class="nv-grid-line" d="M62 80.25 H775"/><text x="54" y="84.25" text-anchor="end" font-size="12">150.2</text><path class="nv-grid-line" d="M62 22.0 H775"/><text x="54" y="26.0" text-anchor="end" font-size="12">206</text><path class="nv-axis-line" d="M62 237.24 H775"/><text x="121.4" y="275" text-anchor="middle" font-size="12">2021</text><text x="240.3" y="275" text-anchor="middle" font-size="12">2022</text><text x="359.1" y="275" text-anchor="middle" font-size="12">2023</text><text x="477.9" y="275" text-anchor="middle" font-size="12">2024</text><text x="596.8" y="275" text-anchor="middle" font-size="12">2025</text><text x="715.6" y="275" text-anchor="middle" font-size="12">2026</text><polyline points="121.4,227.8 240.3,249.8 359.1,201.7 477.9,219.5 596.8,214.3 715.6,216.3" fill="none" stroke="#2474a4" stroke-width="3"/><circle cx="121.4" cy="227.8" r="4" fill="#2474a4"/><text x="121.4" y="218.8" text-anchor="middle" font-size="12">9</text><circle cx="240.3" cy="249.8" r="4" fill="#2474a4"/><text x="240.3" y="240.8" text-anchor="middle" font-size="12">-12</text><circle cx="359.1" cy="201.7" r="4" fill="#2474a4"/><text x="359.1" y="192.7" text-anchor="middle" font-size="12">34</text><circle cx="477.9" cy="219.5" r="4" fill="#2474a4"/><text x="477.9" y="210.5" text-anchor="middle" font-size="12">17</text><circle cx="596.8" cy="214.3" r="4" fill="#2474a4"/><text x="596.8" y="205.3" text-anchor="middle" font-size="12">22</text><circle cx="715.6" cy="216.3" r="4" fill="#2474a4"/><text x="715.6" y="207.3" text-anchor="middle" font-size="12">20</text><rect x="70" y="298" width="13" height="13" fill="#2474a4"/><text x="90" y="309" font-size="12">环比</text><polyline points="121.4,185.0 240.3,255.0 359.1,22.0 477.9,139.0 596.8,172.5 715.6,129.6" fill="none" stroke="#78a633" stroke-width="3"/><circle cx="121.4" cy="185.0" r="4" fill="#78a633"/><text x="121.4" y="168.0" text-anchor="middle" font-size="12">50</text><circle cx="240.3" cy="255.0" r="4" fill="#78a633"/><text x="240.3" y="238.0" text-anchor="middle" font-size="12">-17</text><circle cx="359.1" cy="22.0" r="4" fill="#78a633"/><text x="359.1" y="9.0" text-anchor="middle" font-size="12">206</text><circle cx="477.9" cy="139.0" r="4" fill="#78a633"/><text x="477.9" y="122.0" text-anchor="middle" font-size="12">94</text><circle cx="596.8" cy="172.5" r="4" fill="#78a633"/><text x="596.8" y="155.5" text-anchor="middle" font-size="12">62</text><circle cx="715.6" cy="129.6" r="4" fill="#78a633"/><text x="715.6" y="112.6" text-anchor="middle" font-size="12">103</text><rect x="260" y="298" width="13" height="13" fill="#78a633"/><text x="280" y="309" font-size="12">同比</text></svg></figure>

五年间，NVIDIA 单季收入增长至原来的 **16.3 倍**（CAGR 约 74.8%）：

- 2023 年是生成式 AI 带来的第一个重大收入拐点；
- 2024—2026 年 Q3 环比增速分别为 17%、22%、20%，并未出现持续衰减；
- 2026 年最新季度同比增速由去年同期的 62% 重新加速至 103%，单季环比新增约 196 亿美元，已超过 2023 年 Q3 整个季度的营收。

### 1.3 盈利能力演变（统一 GAAP 口径）

| Q3 财年 | 毛利率 | 毛利率环比变化 | 营业利润 | 营业利润率 | 净利润 |
| --- | ---: | ---: | ---: | ---: | ---: |
| FY2022 | 65.2% | +0.4pp | 26.71 | 37.6% | 24.64 |
| FY2023 | 53.6% | +10.1pp | 6.01 | 10.1% | 6.80 |
| FY2024 | 74.0% | +3.9pp | 104.17 | 57.5% | 92.43 |
| FY2025 | 74.6% | -0.5pp | 218.69 | 62.3% | 193.09 |
| FY2026 | 73.4% | +1.0pp | 360.10 | 63.2% | 319.10 |
| FY2027 | 74.8% | -0.2pp | 775.20 | 66.9% | 652.87 |

<figure class="nv-fig"><figcaption>毛利率与营业利润率演变 <small>单位：%</small></figcaption><svg viewBox="0 0 800 325" role="img" aria-label="毛利率与营业利润率演变" xmlns="http://www.w3.org/2000/svg"><path class="nv-grid-line" d="M62 255.0 H775"/><text x="54" y="259.0" text-anchor="end" font-size="12">0</text><path class="nv-grid-line" d="M62 196.75 H775"/><text x="54" y="200.75" text-anchor="end" font-size="12">18.7</text><path class="nv-grid-line" d="M62 138.5 H775"/><text x="54" y="142.5" text-anchor="end" font-size="12">37.4</text><path class="nv-grid-line" d="M62 80.25 H775"/><text x="54" y="84.25" text-anchor="end" font-size="12">56.1</text><path class="nv-grid-line" d="M62 22.0 H775"/><text x="54" y="26.0" text-anchor="end" font-size="12">74.8</text><path class="nv-axis-line" d="M62 255.0 H775"/><text x="121.4" y="275" text-anchor="middle" font-size="12">2021</text><text x="240.3" y="275" text-anchor="middle" font-size="12">2022</text><text x="359.1" y="275" text-anchor="middle" font-size="12">2023</text><text x="477.9" y="275" text-anchor="middle" font-size="12">2024</text><text x="596.8" y="275" text-anchor="middle" font-size="12">2025</text><text x="715.6" y="275" text-anchor="middle" font-size="12">2026</text><polyline points="121.4,51.9 240.3,88.0 359.1,24.5 477.9,22.6 596.8,26.4 715.6,22.0" fill="none" stroke="#2474a4" stroke-width="3"/><circle cx="121.4" cy="51.9" r="4" fill="#2474a4"/><text x="121.4" y="42.9" text-anchor="middle" font-size="12">65.2</text><circle cx="240.3" cy="88.0" r="4" fill="#2474a4"/><text x="240.3" y="79.0" text-anchor="middle" font-size="12">53.6</text><circle cx="359.1" cy="24.5" r="4" fill="#2474a4"/><text x="359.1" y="15.5" text-anchor="middle" font-size="12">74</text><circle cx="477.9" cy="22.6" r="4" fill="#2474a4"/><text x="477.9" y="13.6" text-anchor="middle" font-size="12">74.6</text><circle cx="596.8" cy="26.4" r="4" fill="#2474a4"/><text x="596.8" y="17.4" text-anchor="middle" font-size="12">73.4</text><circle cx="715.6" cy="22.0" r="4" fill="#2474a4"/><text x="715.6" y="13.0" text-anchor="middle" font-size="12">74.8</text><rect x="70" y="298" width="13" height="13" fill="#2474a4"/><text x="90" y="309" font-size="12">毛利率</text><polyline points="121.4,137.9 240.3,223.5 359.1,75.9 477.9,60.9 596.8,58.1 715.6,46.6" fill="none" stroke="#78a633" stroke-width="3"/><circle cx="121.4" cy="137.9" r="4" fill="#78a633"/><text x="121.4" y="120.9" text-anchor="middle" font-size="12">37.6</text><circle cx="240.3" cy="223.5" r="4" fill="#78a633"/><text x="240.3" y="206.5" text-anchor="middle" font-size="12">10.1</text><circle cx="359.1" cy="75.9" r="4" fill="#78a633"/><text x="359.1" y="58.9" text-anchor="middle" font-size="12">57.5</text><circle cx="477.9" cy="60.9" r="4" fill="#78a633"/><text x="477.9" y="43.9" text-anchor="middle" font-size="12">62.3</text><circle cx="596.8" cy="58.1" r="4" fill="#78a633"/><text x="596.8" y="41.1" text-anchor="middle" font-size="12">63.2</text><circle cx="715.6" cy="46.6" r="4" fill="#78a633"/><text x="715.6" y="29.6" text-anchor="middle" font-size="12">66.9</text><rect x="260" y="298" width="13" height="13" fill="#78a633"/><text x="280" y="309" font-size="12">营业利润率</text></svg></figure>

自 2023 年 AI 需求爆发以来，毛利率稳定在 74% 左右，营业利润率却从 57.5% 抬升至 66.9%。这说明经营杠杆仍在发挥作用：研发、销售与行政费用增速显著慢于营收增速，尚未出现明显的规模不经济。

### 1.4 数据中心业务占比：增长引擎的高度集中

| Q3 财年 | 数据中心收入 | 同比 | 占总收入比例 |
| --- | ---: | ---: | ---: |
| FY2022 | 29.4 | +55% | 41.4% |
| FY2023 | 38.3 | +31% | 64.6% |
| FY2024 | 145.1 | +279% | 80.1% |
| FY2025 | 308.0 | +112% | 87.8% |
| FY2026 | 512.0 | +66% | 89.8% |
| FY2027 | 1,076.0 | +110% | 92.9% |

<figure class="nv-fig"><figcaption>NVIDIA 收入结构演变 <small>绿色：数据中心；灰色：其他业务（单位：%）</small></figcaption><svg viewBox="0 0 800 250" role="img" aria-label="NVIDIA 收入结构演变" xmlns="http://www.w3.org/2000/svg"><text x="115" y="39" text-anchor="end" font-size="13">2021</text><rect x="125" y="20" width="600" height="25" rx="3" fill="#94a3b8" fill-opacity="0.35"/><rect x="125" y="20" width="248.4" height="25" rx="3" fill="#78a633"/><text x="380.4" y="38" text-anchor="start" font-size="13">41.4%</text><text x="115" y="75" text-anchor="end" font-size="13">2022</text><rect x="125" y="56" width="600" height="25" rx="3" fill="#94a3b8" fill-opacity="0.35"/><rect x="125" y="56" width="387.6" height="25" rx="3" fill="#78a633"/><text x="519.6" y="74" text-anchor="start" font-size="13">64.6%</text><text x="115" y="111" text-anchor="end" font-size="13">2023</text><rect x="125" y="92" width="600" height="25" rx="3" fill="#94a3b8" fill-opacity="0.35"/><rect x="125" y="92" width="480.6" height="25" rx="3" fill="#78a633"/><text x="612.6" y="110" text-anchor="start" font-size="13">80.1%</text><text x="115" y="147" text-anchor="end" font-size="13">2024</text><rect x="125" y="128" width="600" height="25" rx="3" fill="#94a3b8" fill-opacity="0.35"/><rect x="125" y="128" width="526.8" height="25" rx="3" fill="#78a633"/><text x="658.8" y="146" text-anchor="start" font-size="13">87.8%</text><text x="115" y="183" text-anchor="end" font-size="13">2025</text><rect x="125" y="164" width="600" height="25" rx="3" fill="#94a3b8" fill-opacity="0.35"/><rect x="125" y="164" width="538.8" height="25" rx="3" fill="#78a633"/><text x="670.8" y="182" text-anchor="start" font-size="13">89.8%</text><text x="115" y="219" text-anchor="end" font-size="13">2026</text><rect x="125" y="200" width="600" height="25" rx="3" fill="#94a3b8" fill-opacity="0.35"/><rect x="125" y="200" width="557.4" height="25" rx="3" fill="#78a633"/><text x="689.4" y="218" text-anchor="start" font-size="13">92.9%</text></svg></figure>

最新季度同比新增约 588 亿美元收入中，约 564 亿美元（占比约 96%）来自数据中心。今天的 NVIDIA 已不能简单按传统半导体公司估值，其增长高度绑定全球 AI 基础设施建设周期。原讨论中提到本季度 Vera Rubin NVL72 开始量产交付并覆盖主要云商与算力商（具体商业交付细节需以官方公告核验）。

### 1.5 现金流、资产负债表与 4,920 亿美元长期承诺

单季来看，FY27 Q3 自由现金流（437.77 亿）较上一季度（213.41 亿）明显恢复；但把观察窗口拉长到**前九个月累计**，现金转化率开始下降：

| 前九个月累计指标 | FY2026 | FY2027 | 同比 |
| --- | ---: | ---: | ---: |
| 营业收入 | 1,478.11 | 2,936.81 | +98.7% |
| 净利润 | 771.07 | 1,832.97 | +137.7% |
| 经营现金流 | 665.30 | 1,226.75 | +84.4% |
| 自由现金流 | 616.75 | 1,136.72 | +84.3% |
| 自由现金流率 | 41.7% | 38.7% | -3.0pp |
| 经营现金流 / 净利润 | 86.3% | 66.9% | -19.4pp |

同期资产负债表与表外承诺扩张更快：

| 资产负债表项目 | 2026-01-25 | 2026-10-25 | 变化 |
| --- | ---: | ---: | ---: |
| 应收账款 | 384.66 | 810.33 | +110.7% |
| 存货 | 214.03 | 397.24 | +85.6% |
| 长期债务 | 74.69 | 323.71 | +333.4% |
| 非上市证券投资 | 222.51 | 655.28 | +194.5% |
| 可交易股权证券 | 128.86 | 442.19 | +243.1% |
| 总资产 | 2,068.03 | 3,721.88 | +80.0% |
| 总负债 | 495.10 | 1,055.22 | +113.1% |

更值得警惕的是**未来支出承诺**单季跳增近四成：

| 承诺事项 | FY27 Q2 | FY27 Q3 | 环比 |
| --- | ---: | ---: | ---: |
| 供应链采购承诺 | 2,790 | 3,900 | +39.8% |
| 云服务及数据中心租赁承诺 | 740 | 1,020 | +37.8% |
| 合计 | 3,530 | 4,920 | +39.4% |

虽然这些是跨年度商业承诺（主要涉及多年期存储芯片协议与长达 20 年的数据中心租赁），并非当期债务，但它标志着 NVIDIA 正在从“轻资产芯片设计商”转向“重资本承诺的 AI 基础设施与生态参与者”。

### 1.6 下季度指引：两个潜在拐点信号

第一，FY2027 Q4 收入指引为 1,300 亿美元（表面环比 +12.2%），但该季度为 **14 周**（比正常的 13 周多一周）。按周均值标准化后，实际隐含周收入增速仅为 **+4.2%**（89.11 亿/周 → 92.86 亿/周）。

第二，毛利率指引回落至 71%—72%（中值 71.5%，较 Q3 下降 3.3 个百分点）：

<figure class="nv-fig"><figcaption>GAAP 毛利率与下一季度指引 <small>单位：%</small></figcaption><svg viewBox="0 0 800 325" role="img" aria-label="GAAP 毛利率与下一季度指引" xmlns="http://www.w3.org/2000/svg"><path class="nv-grid-line" d="M62 255.0 H775"/><text x="54" y="259.0" text-anchor="end" font-size="12">70</text><path class="nv-grid-line" d="M62 196.75 H775"/><text x="54" y="200.75" text-anchor="end" font-size="12">71.5</text><path class="nv-grid-line" d="M62 138.5 H775"/><text x="54" y="142.5" text-anchor="end" font-size="12">73</text><path class="nv-grid-line" d="M62 80.25 H775"/><text x="54" y="84.25" text-anchor="end" font-size="12">74.5</text><path class="nv-grid-line" d="M62 22.0 H775"/><text x="54" y="26.0" text-anchor="end" font-size="12">76</text><text x="133.3" y="275" text-anchor="middle" font-size="12">FY26 Q3</text><text x="275.9" y="275" text-anchor="middle" font-size="12">FY27 Q1</text><text x="418.5" y="275" text-anchor="middle" font-size="12">FY27 Q2</text><text x="561.1" y="275" text-anchor="middle" font-size="12">FY27 Q3</text><text x="703.7" y="275" text-anchor="middle" font-size="12">FY27 Q4(E)</text><polyline points="133.3,123.0 275.9,64.7 418.5,60.8 561.1,68.6 703.7,196.8" fill="none" stroke="#2474a4" stroke-width="3"/><circle cx="133.3" cy="123.0" r="4" fill="#2474a4"/><text x="133.3" y="114.0" text-anchor="middle" font-size="12">73.4</text><circle cx="275.9" cy="64.7" r="4" fill="#2474a4"/><text x="275.9" y="55.7" text-anchor="middle" font-size="12">74.9</text><circle cx="418.5" cy="60.8" r="4" fill="#2474a4"/><text x="418.5" y="51.8" text-anchor="middle" font-size="12">75.0</text><circle cx="561.1" cy="68.6" r="4" fill="#2474a4"/><text x="561.1" y="59.6" text-anchor="middle" font-size="12">74.8</text><circle cx="703.7" cy="196.8" r="4" fill="#2474a4"/><text x="703.7" y="187.8" text-anchor="middle" font-size="12">71.5</text><rect x="70" y="298" width="13" height="13" fill="#2474a4"/><text x="90" y="309" font-size="12">毛利率</text></svg></figure>

按指引中值推算，FY27 Q4 营业利润约为 819.5 亿美元（环比 +5.7%），但**平均每周营业利润由 59.63 亿微降至 58.54 亿（-1.8%）**。剔除额外一周后，下季度营业利润可能不增反降——这是整份财报最值得追踪的潜在拐点信号。

> **治理事件待核验提示：** 原讨论中曾提及 2026 年 11 月中旬管理层短期变动与董事会调查传闻；该事项未在本归档中获官方核验，不作为已确认事实引用。

---

## 二、五年财报连起来看，真正值得关注的五个信号

> **核心问题：** 剥离表层“同比翻倍”的震撼数字，从连续五年的财务轨迹中能看到什么深层变化？

我看到的不是“NVIDIA 增长已经见顶”，而是**增长的质量、盈利结构和风险承担方式正在发生根本转向**。

### 2.1 边际盈利效率可能接近顶部

比起同比 +103% 的总营收，更敏感的指标是**边际营业利润率**（每新增 100 美元收入能带来多少新增营业利润）：

| 财务指标 | FY27 Q2 | FY27 Q3 | FY27 Q4 指引推算 |
| --- | ---: | ---: | ---: |
| 营业收入 | 962 亿 | 1,158 亿 | 1,300 亿 |
| 营业利润 | 637 亿 | 775 亿 | 819.5 亿 |
| 营业利润率 | 66.2% | 66.9% | 63.0% |
| **边际营业利润率** | — | **约 70.4%** | **约 31.3%** |

<figure class="nv-fig"><figcaption>每新增 100 美元收入带来的营业利润 <small>单位：美元</small></figcaption><svg viewBox="0 0 800 120" role="img" aria-label="每新增100美元收入带来的营业利润" xmlns="http://www.w3.org/2000/svg"><text x="115" y="39" text-anchor="end" font-size="13">Q2→Q3</text><rect x="125" y="20" width="600" height="25" rx="3" fill="#78a633"/><text x="732" y="38" text-anchor="start" font-size="13">70.4</text><text x="115" y="75" text-anchor="end" font-size="13">Q3→Q4(E)</text><rect x="125" y="56" width="266.8" height="25" rx="3" fill="#78a633"/><text x="398.8" y="74" text-anchor="start" font-size="13">31.3</text></svg></figure>

即使管理层预期 Q4 是毛利率低点、FY2028 将回升至 72%—73%，仍低于当前 74.8% 的高位。这足以作为**盈利能力拐点的候选信号**。

### 2.2 从轻资产卖铲人转向生态资本深度绑定

当应收账款（+111%）、长期债务（+333%）、非上市股权投资（+194%）与可交易股权证券（+243%）同步激增时，一个必须持续检验的问题浮出水面：

<figure class="nv-fig"><figcaption>潜在产业资金循环机制示意 <small>框架推演，并非已证实的具体关联交易</small></figcaption><svg viewBox="0 0 800 320" role="img" aria-label="潜在产业资金循环机制示意" xmlns="http://www.w3.org/2000/svg"><defs><marker id="nv-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#64748b"/></marker></defs><g class="nv-box-fill"><rect x="295" y="10" width="210" height="55" rx="6"/><rect x="30" y="126" width="235" height="62" rx="6"/><rect x="535" y="126" width="235" height="62" rx="6"/><rect x="270" y="247" width="260" height="52" rx="6"/></g><g text-anchor="middle" font-size="15"><text x="400" y="43" font-weight="bold">NVIDIA</text><text x="148" y="151">AI 公司</text><text x="148" y="174" font-size="12">模型及应用企业</text><text x="652" y="151">云服务商</text><text x="652" y="174" font-size="12">算力基础设施企业</text><text x="400" y="278">终端用户真实付费需求</text></g><g stroke="#64748b" fill="none" stroke-width="2" marker-end="url(#nv-arr)"><path d="M335 65 L160 126"/><path d="M465 65 L640 126"/><path d="M265 158 H535"/><path d="M710 126 Q760 16 505 35"/><path d="M310 247 L175 188" stroke-dasharray="5 3"/><path d="M490 247 L625 188" stroke-dasharray="5 3"/></g><g font-size="13" text-anchor="middle"><text x="225" y="88">股权投资</text><text x="575" y="89">投资/租赁</text><text x="400" y="149">购买算力</text><text x="665" y="40">采购GPU</text></g></svg></figure>

NVIDIA 的生态投资究竟在帮助下游建立可持续的独立造血能力，还是部分订单依赖整个产业持续融资？两者在短期利润表上极为相似，但在长期估值上截然不同。

### 2.3 利润表比现金流量表更乐观

前九个月净利润增速（+137.7%）比自由现金流增速（+84.3%）高出 53.4 个百分点，每 100 美元净利润对应的经营现金流从 $86.3 降至 $66.9。投资分析需要逐步降低对 GAAP EPS 增速的单一依赖，转而盯紧**营业利润、自由现金流与 ROIC**。

### 2.4 巨额承诺的双向杠杆

4,920 亿美元的采购与租赁承诺具有典型两面性：需求持续高景气时，提前锁定 HBM 与稀缺产能构成护城河；一旦下游资本开支放缓，刚性长约则会反噬利润。经营杠杆从来是双向的。

### 2.5 商业演进的三个阶段

| 阶段 | 核心增长逻辑 | 主要风险 |
| --- | --- | --- |
| 2021—2022 | 游戏、传统数据中心 | 半导体周期 |
| 2023—2025 | 生成式 AI、GPU 供不应求 | 产能与交付 |
| 2026 至今 | 大规模 AI 基础设施、生态投资 | 资本回报、客户偿付、竞争与需求持续性 |

过去买 NVIDIA 是在押注 **AI 技术革命**；现在买 NVIDIA，越来越需要同时押注**整个 AI 产业的资本回报率**。

---

## 三、收入、利润与现金流是否同步？核心客户付得起吗？

> **核心问题：** 能否证实收入、主营利润和现金流是否同步？NVIDIA 下游核心客户究竟是谁，它们的独立盈利与融资能力如何？

### 3.1 利润与现金流背离的精确拆解

结论需要分时间尺度看：
- **单看最新季度（FY27 Q3）：** 收入 +103%、营业利润 +115%、经营现金流 +103%、自由现金流 +98%，四者高度同步，主营业务经营质量并未恶化。
- **拉长至前九个月累计：** 收入 +98.7%，自由现金流 +84.3%，落后 14.4 个百分点。原因可以从现金流量表直接拆出：

| 现金流影响因素（前九个月） | FY2026 | FY2027 | 同比增量 |
| --- | ---: | ---: | ---: |
| 股权证券投资净收益 | 34.26 亿 | 254.74 亿 | +220.48 亿 |
| 应收账款增加造成的现金占用 | 103.25 亿 | 426.42 亿 | +323.17 亿 |
| 存货增加造成的现金占用 | 97.03 亿 | 183.52 亿 | +86.49 亿 |
| 预付及其他资产现金占用 | -8.57 亿 | 78.46 亿 | +87.03 亿 |
| 应付账款增加带来的现金补充 | 20.32 亿 | 85.50 亿 | +65.18 亿 |

也就是说，前九个月净利润被 254.74 亿美元的非主营股权投资收益显著推高，而应收账款与存货扩张额外占用了大量营运资金。目前没有证据指向收入虚增或大规模坏账，但**现金转化效率下降**是已经确认的事实，后续最关键的跟踪指标是**应收账款周转天数（DSO）**。

### 3.2 下游核心客户的四层结构与现金流压力

NVIDIA 披露前三家直接客户合计占总收入的 36%（14%、11%、11%，约 417 亿美元/季），但未公开姓名。按产业链位置看，下游分为大型云商、大型互联网公司、专业算力商与 AI 模型公司四类（注意它们之间存在上下游嵌套，不可简单相加）。

观察六家核心上市客户最新披露季度的现金流与资本支出（采用“经营现金流 − 现金资本支出”的简化口径横向对比）：

| 公司 | 经营现金流 | 现金资本支出 | 简化自由现金流 | CapEx / 经营现金流 |
| --- | ---: | ---: | ---: | ---: |
| Microsoft | 580 | 394 | +186 | 68% |
| Google | 423 | 514 | -91 | 121% |
| Amazon | 424 | 773 | -348 | 182% |
| Meta | 328 | 339 | -12 | 104% |
| Oracle | 231 | 285 | -54 | 123% |
| CoreWeave | 20 | 94 | -75 | 478% |
| **合计** | **2,006** | **2,399** | **约 -394** | **120%** |

<figure class="nv-fig"><figcaption>核心客户资本支出对经营现金流的消耗 <small>单位：%（虚线为 100% 自给覆盖线）</small></figcaption><svg viewBox="0 0 800 281" role="img" aria-label="核心客户资本支出对经营现金流的消耗" xmlns="http://www.w3.org/2000/svg"><text x="115" y="39" text-anchor="end" font-size="13">Microsoft</text><rect x="125" y="20" width="85.4" height="25" rx="3" fill="#78a633"/><text x="217.4" y="38" text-anchor="start" font-size="13">68%</text><text x="115" y="75" text-anchor="end" font-size="13">Meta</text><rect x="125" y="56" width="130.5" height="25" rx="3" fill="#78a633"/><text x="262.5" y="74" text-anchor="start" font-size="13">104%</text><text x="115" y="111" text-anchor="end" font-size="13">Google</text><rect x="125" y="92" width="151.9" height="25" rx="3" fill="#78a633"/><text x="283.9" y="110" text-anchor="start" font-size="13">121%</text><text x="115" y="147" text-anchor="end" font-size="13">Oracle</text><rect x="125" y="128" width="154.4" height="25" rx="3" fill="#78a633"/><text x="286.4" y="146" text-anchor="start" font-size="13">123%</text><text x="115" y="183" text-anchor="end" font-size="13">Amazon</text><rect x="125" y="164" width="228.5" height="25" rx="3" fill="#78a633"/><text x="360.5" y="182" text-anchor="start" font-size="13">182%</text><text x="115" y="219" text-anchor="end" font-size="13">CoreWeave</text><rect x="125" y="200" width="600" height="25" rx="3" fill="#b65c54"/><text x="732" y="218" text-anchor="start" font-size="13">478%</text><path class="nv-ref-line" d="M250.5 12 V246" stroke-dasharray="5 4"/><text x="250.5" y="266" text-anchor="middle" font-size="12">100% 覆盖线</text></svg></figure>

六家核心客户中，最新季度**只有 Microsoft 的经营现金流能够完全覆盖资本支出**；其余公司均需动用历史现金储备或外部融资来支撑扩张速度。

### 3.3 分层信用与盈利画像

1. **现金牛巨头（Microsoft / Google / Amazon / Meta）：** 现有主业盈利和发债能力极强（例如 Microsoft 新债利率约 4.85%—6.35%，AWS 营业利润同比 +56%），短期不缺支付能力；但 Google 自由现金流已连续两季转负且拥有自研 TPU，Meta 自由现金流同样转负，巨头们正把轻资产现金流大量沉淀进重资产折旧池。
2. **高杠杆算力商（Oracle / CoreWeave）：** Oracle 新债票面利率高达 7.00%—8.65%（较 Microsoft 同期债高出 200—250bp），融资正在变贵；CoreWeave 2026 Q3 收入同比 +168% 至 36.61 亿，但净利息支出同比 +173% 至 8.46 亿，净亏损扩大 545% 至 7.09 亿，尚未证明脱离持续外部融资后的自我造血能力。
3. **AI 模型公司（OpenAI / Anthropic）：** 收入增长迅猛且融资能力极强，但长期算力承诺高达数千亿美元，盈利波动或现金消耗巨大，且其核心投资方与上游算力/云供应商存在显著重叠。

<figure class="nv-fig"><figcaption>NVIDIA 与六家核心下游企业单季自由现金流对比 <small>单位：亿美元</small></figcaption><svg viewBox="0 0 800 120" role="img" aria-label="NVIDIA 与六家核心下游企业自由现金流对比" xmlns="http://www.w3.org/2000/svg"><text x="115" y="39" text-anchor="end" font-size="13">NVIDIA</text><rect x="409.2" y="20" width="315.8" height="25" rx="3" fill="#78a633"/><text x="732" y="38" text-anchor="start" font-size="13">+437.8</text><text x="115" y="75" text-anchor="end" font-size="13">六家下游合计</text><rect x="125" y="56" width="284.2" height="25" rx="3" fill="#b65c54"/><text x="118" y="74" text-anchor="end" font-size="13">-394</text></svg></figure>

**NVIDIA 目前并不缺订单，真正需要验证的是这些订单在未来 3—5 年是否具备可持续的经济基础。**

---

## 四、这种规模的生意，整体上是否健康？

> **核心问题：** 站在整个 AI 产业链的高度，当前这种资本开支规模与利润分配结构是否健康？

回答必须切分成两个视角：
- **CPA（财务质量）视角：** NVIDIA 自身主营业务依然高度健康，具备罕见的盈利与现金创造能力；
- **CFA（资本回报）视角：** 支撑这一体量的产业扩张模式已进入高风险阶段，全产业链的风险调整后长期资本回报率尚未得到充分证明。

### 4.1 利润向上游集中，风险向下游沉淀

2026 年前三季度，上述六家下游企业累计经营现金流 5,480 亿美元，累计资本支出却高达 5,840 亿美元（CapEx / 经营现金流 = 106%）。产业链呈现出清晰的非对称风险结构：

<figure class="nv-fig"><figcaption>产业链收入传导与风险承担结构</figcaption><div class="nv-vertical"><div class="nv-node"><b>NVIDIA / 芯片供应商</b><br><small>设备交付即确认高毛利收入与现金流</small></div><div class="nv-arrow">↑</div><div class="nv-node"><b>云厂商 / 算力服务商</b><br><small>承担重资本支出、设备折旧、债务利息与利用率风险</small></div><div class="nv-arrow">↑</div><div class="nv-node"><b>AI 模型及应用企业</b><br><small>承担研发支出、高昂算力成本与商业化不确定性</small></div><div class="nv-arrow">↑</div><div class="nv-node"><b>企业及个人终端用户</b><br><small>真正独立于产业融资的真实付费需求</small></div></div></figure>

### 4.2 交互式压力测试：1 万亿美元投入需要多少年收入才能回本？

假设整个产业新增资本投入 `I`、经济使用寿命 `n` 年、资本成本 `r`（WACC）、期末残值为 0，按资本回收系数公式计算每年所需经营净现金流：

> **CF = I × r(1 + r)ⁿ / [(1 + r)ⁿ − 1]**

拖动下方滑块，可以自行测试不同资本规模、折旧寿命与 WACC 下的年度现金流与新增收入门槛：

<figure class="nv-fig nv-model" id="nv-capital"><figcaption>AI 基础设施投资回报压力测试 <small>可交互测算</small></figcaption><label for="nv-ci">新增资本投入（亿美元）<output id="nv-cio">10000</output></label><input id="nv-ci" type="range" min="1000" max="20000" step="500" value="10000"><label for="nv-cn">资产经济使用寿命</label><select id="nv-cn"><option value="3">3 年</option><option value="4">4 年</option><option selected value="5">5 年</option><option value="6">6 年</option><option value="8">8 年</option></select><label for="nv-cr">资本成本 WACC（%）<output id="nv-cro">8</output></label><input id="nv-cr" type="range" min="4" max="15" step="0.5" value="8"><label for="nv-cm">经营净现金流率（%）<output id="nv-cmo">30</output></label><input id="nv-cm" type="range" min="10" max="60" step="5" value="30"><div class="nv-results" id="nv-cres">年度经营净现金流要求：2,504.56 亿美元；年度新增收入要求：8,348.55 亿美元</div><small>说明：以 NPV = 0 为回本门槛；现金流扣除运营成本但未扣融资利息，避免与 WACC 重复计算。参数均为情景假设，不代表行业官方预测。</small></figure>

在默认假设（1 万亿投入、5 年寿命、8% WACC、30% 净现金流率）下，产业每年需要创造 **2,505 亿美元**增量经营净现金流，对应每年 **8,348 亿美元**、五年累计约 **4.17 万亿美元**的新增经济价值（含直接付费与效率提升）。

### 4.3 需求驱动 vs. 融资驱动，以及历史镜鉴

<figure class="nv-fig"><figcaption>需求驱动与融资驱动的商业循环对照</figcaption><div class="nv-cols"><div><b>需求驱动模式（可持续）</b><div class="nv-node">终端用户真实需求</div><div class="nv-arrow">↓</div><div class="nv-node">AI 企业创造经营利润</div><div class="nv-arrow">↓</div><div class="nv-node">云厂商获得资本回报</div><div class="nv-arrow">↓</div><div class="nv-node">采购更多 GPU</div><div class="nv-arrow">↓</div><div class="nv-node">NVIDIA 收入增长</div><small>依靠终端经营现金流完成闭环</small></div><div><b>融资驱动模式（高脆弱性）</b><div class="nv-node">供应商及资本市场注资</div><div class="nv-arrow">↓</div><div class="nv-node">AI 企业获得融资</div><div class="nv-arrow">↓</div><div class="nv-node">采购云计算算力</div><div class="nv-arrow">↓</div><div class="nv-node">云厂商采购 GPU</div><div class="nv-arrow">↓</div><div class="nv-node">供应商收入与估值增长</div><small>高度依赖资本市场持续输血或尽快跑通盈利</small></div></div></figure>

回顾 19 世纪铁路建设、1990 年代通信光纤铺设与 2010 年代美国页岩油革命，历史反复证明：**技术方向正确、市场需求真实、资本投资回报糟糕，这三件事完全可以同时成立。**

---

## 五、如何严格验证 AI 产业的长期资本回报率？

> **核心问题：** 既然建设期 CapEx 领先于利润是正常现象，那么“风险调整后的长期 ROIC 尚未得到充分证明”究竟该如何证伪或证实？

必须区分两个命题：“尚未证明资本回报率足够高”并不等于“已经证明资本回报率不足”。严谨验证需要三层证据：投入规模、增量 ROIC vs. WACC，以及全生命周期经济寿命。

### 5.1 资本开支加速与 ROIC − WACC 分化

Microsoft、Google、Amazon、Meta 四家巨头的单季现金资本支出已从 2024 Q3 的 589 亿跃升至 2025 Q3 的 973 亿（+65%），再飙升至 2026 Q3 的 **2,019 亿（+107%）**。与此同时，原讨论引用的 LSEG 研究（2026 年 11 月，数据需独立核验）显示大型云商 WACC 由 7% 抬升至约 9%，专业算力商资本成本达 10%—20%，各公司整体预期 ROIC − WACC 呈现明显分化：

<figure class="nv-fig"><figcaption>预期 ROIC − WACC 对比（原讨论引用 LSEG 口径） <small>单位：百分点</small></figcaption><svg viewBox="0 0 800 355" role="img" aria-label="预期 ROIC 减 WACC 对比" xmlns="http://www.w3.org/2000/svg"><text x="115" y="39" text-anchor="end" font-size="13">Google</text><rect x="387.5" y="20" width="337.5" height="25" rx="3" fill="#78a633"/><text x="732" y="38" text-anchor="start" font-size="13">+45</text><text x="115" y="75" text-anchor="end" font-size="13">Microsoft</text><rect x="387.5" y="56" width="127.5" height="25" rx="3" fill="#78a633"/><text x="522" y="74" text-anchor="start" font-size="13">+17</text><text x="115" y="111" text-anchor="end" font-size="13">Meta</text><rect x="387.5" y="92" width="90" height="25" rx="3" fill="#78a633"/><text x="484.5" y="110" text-anchor="start" font-size="13">+12</text><text x="115" y="147" text-anchor="end" font-size="13">Amazon</text><rect x="387.5" y="128" width="22.5" height="25" rx="3" fill="#78a633"/><text x="417" y="146" text-anchor="start" font-size="13">+3</text><text x="115" y="183" text-anchor="end" font-size="13">Oracle</text><rect x="387.5" y="164" width="15" height="25" rx="3" fill="#78a633"/><text x="409.5" y="182" text-anchor="start" font-size="13">+2</text><text x="115" y="219" text-anchor="end" font-size="13">Alibaba</text><rect x="387.5" y="200" width="7.5" height="25" rx="3" fill="#78a633"/><text x="402" y="218" text-anchor="start" font-size="13">+1</text><text x="115" y="255" text-anchor="end" font-size="13">Nebius</text><rect x="350" y="236" width="37.5" height="25" rx="3" fill="#b65c54"/><text x="343" y="254" text-anchor="end" font-size="13">-5</text><text x="115" y="291" text-anchor="end" font-size="13">CoreWeave</text><rect x="335" y="272" width="52.5" height="25" rx="3" fill="#b65c54"/><text x="328" y="290" text-anchor="end" font-size="13">-7</text><text x="115" y="327" text-anchor="end" font-size="13">IREN</text><rect x="125" y="308" width="262.5" height="25" rx="3" fill="#b65c54"/><text x="118" y="326" text-anchor="end" font-size="13">-35</text></svg></figure>

注意这里的关键方法论陷阱：Google、Microsoft 的高整体 ROIC 很大程度源于成熟的搜索、办公与传统云业务，**不能用集团整体 ROIC 替代 AI 增量投入资本回报率（ROIIC）**。真正应测算的是：

> **ROIIC_AI = ΔNOPAT_AI / ΔInvested Capital_AI**
> **EVA_AI = NOPAT_AI − Capital_AI × WACC_AI**

截至目前，四大云厂商虽然展示了亮眼的云收入与部分营业利润增长，但无一完整披露独立的 AI 资产规模、项目级回收周期或增量 ROIC；标普等信用评级机构也开始因现金流缺口对部分巨头的评级展望提出警示。

### 5.2 交互式项目测算：GPU 数据中心真的赚钱吗？

即便首年满负荷收入可观、EBITDA 利润率看似极高，只要把**实际利用率、算力租赁年降价幅度、经济寿命缩短**（如 NVIDIA 加快产品迭代导致旧卡经济寿命从 6 年压缩至 3—4 年，年均资本消耗直接翻倍）放进贴现模型，项目净现值（NPV）就会发生剧烈变化：

<figure class="nv-fig nv-model" id="nv-gpu"><figcaption>AI 数据中心项目投资回报模型 <small>可交互测算 · 单位：亿美元</small></figcaption><label for="nv-gi">初始投资<output id="nv-gio">100</output></label><input id="nv-gi" type="range" min="20" max="200" step="10" value="100"><label for="nv-gr">满负荷年度收入<output id="nv-gro">50</output></label><input id="nv-gr" type="range" min="10" max="100" step="5" value="50"><label for="nv-gu">实际算力利用率（%）<output id="nv-guo">80</output></label><input id="nv-gu" type="range" min="30" max="100" step="5" value="80"><label for="nv-gc">现金运营成本 / 收入（%）<output id="nv-gco">30</output></label><input id="nv-gc" type="range" min="10" max="60" step="5" value="30"><label for="nv-gd">算力价格年度下降幅度（%）<output id="nv-gdo">10</output></label><input id="nv-gd" type="range" min="0" max="40" step="5" value="10"><label for="nv-gw">税前项目折现率（%）<output id="nv-gwo">10</output></label><input id="nv-gw" type="range" min="5" max="20" step="1" value="10"><label for="nv-gn">资产经济使用寿命</label><select id="nv-gn"><option value="3">3 年</option><option value="4">4 年</option><option selected value="5">5 年</option><option value="6">6 年</option><option value="8">8 年</option></select><div class="nv-results" id="nv-gres"></div><div id="nv-gflows"></div><small>说明：采用简化税前现金流口径，假设运营成本随收入同比例变化且利用率恒定，未计税收、追加投资及残值；现实中电力、折旧与机房租约具备刚性固定成本，下行弹性可能更大。</small></figure>

### 5.3 建立批次追踪与最终证据等级

由于基础设施建设存在投产时滞，科学验证必须按**投入批次（Vintage / Cohort）**分别追踪 2023、2024、2025 年投产资产的全生命周期现金回收、GPU 二手残值与租赁价格曲线。

总结当前全部证据的严谨等级：

| 核心主张 | 当前证据强度 |
| --- | --- |
| AI 资本支出正在大幅增长 | **强**（财报直接支持） |
| AI 产业已产生真实收入与部分云业务利润 | **强**（财报直接支持） |
| 部分专业算力商资本回报承压 | **中等**（财报与外部预测支持） |
| 整个 AI 产业长期 ROIC 高于 WACC | **证据不足** |
| 整个 AI 产业长期 ROIC 低于 WACC | **同样证据不足** |
| NVIDIA 的生意已经不可持续 | **尚不成立** |

**结语：** 这不是一份看空 AI 的结论，而是指出当前高估值叙事中尚未完成闭环的关键一环。下一阶段真正值得研究的，早已不是“AI 有没有价值”，而是**AI 创造的经济价值，是否足以支撑当前资本投入的价格与规模。**

---

## 附录｜原始财报与核验入口

文中涉及的财务数据、管理层电话会议表述及外部机构测算，建议结合以下官方渠道逐项核验：

- [NVIDIA 投资者关系与财务报告](https://investor.nvidia.com/financial-info/financial-reports-and-sec-filings/default.aspx)
- [SEC EDGAR：NVIDIA 官方备案](https://www.sec.gov/edgar/browse/?CIK=1045810)
- [Microsoft 投资者关系](https://www.microsoft.com/en-us/Investor/)
- [Alphabet 投资者关系](https://abc.xyz/investor/)
- [Amazon 投资者关系](https://ir.aboutamazon.com/)
- [Meta 投资者关系](https://investor.atmeta.com/)
- [Oracle 投资者关系](https://investor.oracle.com/)
- [CoreWeave 投资者关系](https://investors.coreweave.com/)
- [LSEG 研究：Data centre financing: Will the growth continue?](https://www.lseg.com/en/insights/data-analytics/data-center-financing-will-the-growth-continue)

<script>
  (function () {
    const byId = (id) => document.getElementById(id);
    const num = (id) => Number(byId(id).value);
    const fmt = (x) => x.toLocaleString('zh-CN', { maximumFractionDigits: 2 });

    function updateModels() {
      const capitalRoot = byId('nv-capital');
      const gpuRoot = byId('nv-gpu');
      if (!capitalRoot || !gpuRoot) return;

      document.querySelectorAll('.nv-model input[type="range"]').forEach((el) => {
        const out = byId(el.id + 'o');
        if (out) out.textContent = el.value;
      });

      const i = num('nv-ci');
      const r = num('nv-cr') / 100;
      const n = num('nv-cn');
      const m = num('nv-cm') / 100;
      const cf = (i * r) / (1 - Math.pow(1 + r, -n));
      byId('nv-cres').textContent =
        '年度经营净现金流要求：' + fmt(cf) + ' 亿美元；年度新增收入要求：' + fmt(cf / m) + ' 亿美元；' + n + ' 年累计新增收入：' + fmt((cf / m) * n) + ' 亿美元';

      const cap = num('nv-gi');
      const rev = num('nv-gr');
      const u = num('nv-gu') / 100;
      const c = num('nv-gc') / 100;
      const d = num('nv-gd') / 100;
      const w = num('nv-gw') / 100;
      const life = num('nv-gn');

      const flows = Array.from({ length: life }, (_, j) => rev * u * Math.pow(1 - d, j) * (1 - c));
      const npv = flows.reduce((s, x, j) => s + x / Math.pow(1 + w, j + 1), -cap);
      const total = flows.reduce((s, x) => s + x, 0);
      const maxFlow = Math.max(...flows, 1);

      byId('nv-gres').textContent =
        '项目净现值 NPV：' + fmt(npv) + ' 亿美元；未折现累计净现金流：' + fmt(total) + ' 亿美元；' + (npv >= 0 ? '达到' : '未达到') + '设定资本回报门槛';
      const flowsEl = byId('nv-gflows');
      flowsEl.replaceChildren();
      flows.forEach((x, j) => {
        const row = document.createElement('div');
        row.className = 'nv-flowrow';
        const label = document.createElement('span');
        label.textContent = '第 ' + (j + 1) + ' 年';
        const bar = document.createElement('span');
        bar.className = 'nv-flowbar';
        bar.style.width = Math.max(2, (x / maxFlow) * 65).toFixed(1) + '%';
        const val = document.createElement('span');
        val.textContent = fmt(x) + ' 亿';
        row.append(label, bar, val);
        flowsEl.appendChild(row);
      });
    }

    document.querySelectorAll('.nv-model input, .nv-model select').forEach((el) => {
      el.addEventListener('input', updateModels);
      el.addEventListener('change', updateModels);
    });
    updateModels();
  })();
</script>
