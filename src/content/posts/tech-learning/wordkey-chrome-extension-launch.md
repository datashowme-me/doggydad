---
title: 'WordKey 正式上线 Chrome 商店：把每一次敲击键盘，变成沉浸式英语词汇与盲打训练'
date: '2026-12-04'
description: 'WordKey Chrome 扩展正式上架应用商店：内置 13 套全学段离线词库与 30,000+ 词条、60fps 立体机械键盘与双手动态指法引导、网页按需提词与侧边栏跟打，坚持零追踪纯本地隐私优先，并支持可选 BYOK 个人 AI 语境释义。'
keywords: [WordKey, Chrome扩展, Chrome插件, 英语单词盲打, 标准指法练习, 离线词库, 机械键盘音效, 网页提词, 艾宾浩斯背单词, BYOK, 隐私优先]
tags: [技术学习, Chrome扩展, WordKey, 效率工具, 英语学习, 产品发布]
author: DoggyDad
category: tech-learning
recommendedFor: 希望用盲打肌肉记忆高效记单词的英语学习者、小学生亲子伴学家长、备考人群及阅读英文文档的程序员
rating: 4.8
takeaways:
  - WordKey Chrome 扩展基于 Manifest V3 构建，融合「视觉拼写 + 真人听音 + 60fps 十指肌肉记忆 + 双语同步短文」，让背单词不再停留在用眼睛刷卡片。
  - 安装即内置 13 套完整离线词库（30,000+ 词条）与 46 篇双语同步短文，覆盖小学教材、美国 K–5、RAZ、Word Power 词根、四六级、雅思托福、考研、Oxford 5000 与程序员词汇，断网秒开且支持一键打印 A4 默写单。
  - 支持 Chrome 侧边栏按需提取当前英文网页生词并直接跟打，遵循零侵入最小权限架构，错词自动归入本地生词本配合艾宾浩斯循环默写。
  - 无需注册、零云端追踪，全部学习进度仅保存在本地浏览器；进阶用户可在设置中按需接入自己的 DeepSeek、OpenAI 兼容或 Gemini API Key 实现直连 BYOK AI 语境精讲。
---

<style>
  .wk-cta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.2rem;
    flex-wrap: wrap;
    margin: 1.4rem 0 2rem;
    padding: 1.15rem 1.35rem;
    border: 1px solid var(--color-border, #ded7ca);
    border-radius: 10px;
    background: var(--color-surface-raised, #fffdf8);
  }
  .wk-cta-copy strong {
    display: block;
    font-family: var(--font-serif, serif);
    font-size: 1.08rem;
    color: var(--color-heading, #24211d);
    margin-bottom: 0.25rem;
  }
  .wk-cta-copy span {
    display: block;
    font-size: 0.84rem;
    color: var(--color-text-muted, #81786d);
    line-height: 1.6;
  }
  .wk-cta-actions {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    flex-wrap: wrap;
  }
  .wk-btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.55rem 1.1rem;
    border-radius: 7px;
    background: #315f59;
    color: #fffdf8 !important;
    font-size: 0.86rem;
    font-weight: 700;
    text-decoration: none;
    transition: opacity 0.15s ease;
  }
  .wk-btn-primary:hover {
    opacity: 0.9;
  }
  .wk-btn-secondary {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.52rem 0.95rem;
    border: 1px solid var(--color-border-strong, #bdb3a4);
    border-radius: 7px;
    background: var(--color-surface, #fbf9f4);
    color: var(--color-heading, #24211d) !important;
    font-size: 0.84rem;
    font-weight: 600;
    text-decoration: none;
  }
  .wk-fig {
    margin: 1.6rem 0 2.1rem;
    padding: 1.15rem 1.25rem;
    border: 1px solid var(--color-border, #ded7ca);
    border-radius: 10px;
    background: var(--color-surface-raised, #fffdf8);
    color: var(--color-text, #36322c);
    break-inside: avoid;
  }
  .wk-fig figcaption {
    margin-top: 0.85rem;
    font-size: 0.84rem;
    color: var(--color-text-muted, #81786d);
    line-height: 1.6;
  }
  .wk-fig figcaption strong {
    color: var(--color-heading, #24211d);
  }
  .wk-fig svg {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
  }
  .wk-k-bg {
    fill: var(--color-surface, #fbf9f4);
    stroke: var(--color-border, #ded7ca);
  }
  .wk-k-head {
    fill: var(--color-heading, #24211d);
    font-weight: 700;
  }
  .wk-k-muted {
    fill: var(--color-text-muted, #81786d);
  }
  .wk-k-soft {
    fill: var(--color-text-soft, #5f584f);
  }
  .wk-k-line {
    stroke: var(--color-border-strong, #bdb3a4);
  }
  .wk-steps {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
    margin: 1.25rem 0 1.8rem;
  }
  .wk-step-card {
    padding: 1rem 1.1rem;
    border: 1px solid var(--color-border, #ded7ca);
    border-radius: 8px;
    background: var(--color-surface, #fbf9f4);
  }
  .wk-step-num {
    display: block;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: #315f59;
    margin-bottom: 0.4rem;
  }
  .wk-step-card strong {
    display: block;
    font-size: 0.96rem;
    color: var(--color-heading, #24211d);
    margin-bottom: 0.4rem;
  }
  .wk-step-card p {
    margin: 0 !important;
    font-size: 0.85rem;
    color: var(--color-text-soft, #5f584f);
    line-height: 1.65;
  }
  @media (max-width: 720px) {
    .wk-steps {
      grid-template-columns: 1fr;
    }
  }
</style>

<div class="wk-cta">
  <div class="wk-cta-copy">
    <strong>WordKey Chrome 扩展已正式上架应用商店</strong>
    <span>13 套离线词库 · 60fps 双手动态指法引导 · 词句文同步朗读 · 零追踪纯本地隐私优先</span>
  </div>
  <div class="wk-cta-actions">
    <a class="wk-btn-primary" href="https://chromewebstore.google.com/detail/iojhmhhfojajolmjaehcajahbocnclml?utm_source=item-share-cb" target="_blank" rel="noopener noreferrer">前往 Chrome 商店安装 ↗</a>
    <a class="wk-btn-secondary" href="https://learn.wordsmaster.app/" target="_blank" rel="noopener noreferrer">在线网页版体验</a>
  </div>
</div>

背单词最容易半途而废的原因，往往不是不够努力，而是**「只用眼睛扫」留不下深刻印象**。WordKey 尝试用一种更符合直觉的方式：把听音辨词、语境阅读和机械键盘盲打揉进你的 Chrome 浏览器里，让你在日常工作与学习中，用指尖自然记住每一个词。

<figure class="wk-fig">
  <svg viewBox="0 0 680 230" role="img" aria-label="WordKey 四维记忆闭环示意图：视觉拼写、真人听音与机械轴音效、60fps 盲打肌肉记忆、双语同步短文语境">
    <rect class="wk-k-bg" x="8" y="8" width="664" height="214" rx="10" />
    <text class="wk-k-muted" x="28" y="34" font-size="11" font-family="ui-monospace,monospace" letter-spacing="1.5">WORDKEY · FOUR-SENSORY LEARNING LOOP</text>
    <text class="wk-k-head" x="28" y="58" font-size="17">把每一次清脆敲击，变成「眼 · 耳 · 手 · 语境」同步联动的词汇记忆</text>
    <rect x="28" y="78" width="144" height="122" rx="8" fill="#315f59" fill-opacity="0.09" stroke="#315f59" stroke-opacity="0.35" />
    <text x="42" y="102" font-size="11" font-weight="700" fill="#315f59" font-family="ui-monospace,monospace">01 / VISUAL</text>
    <text class="wk-k-head" x="42" y="124" font-size="14">视觉与音节拆分</text>
    <text class="wk-k-soft" x="42" y="146" font-size="11.5">逐字母高亮拼写进度</text>
    <text class="wk-k-soft" x="42" y="164" font-size="11.5">美/英双音标与词根拆解</text>
    <text class="wk-k-soft" x="42" y="182" font-size="11.5">支持隐藏拼写纯默写</text>
    <rect x="188" y="78" width="144" height="122" rx="8" fill="#a34a2a" fill-opacity="0.09" stroke="#a34a2a" stroke-opacity="0.35" />
    <text x="202" y="102" font-size="11" font-weight="700" fill="#a34a2a" font-family="ui-monospace,monospace">02 / AUDIO</text>
    <text class="wk-k-head" x="202" y="124" font-size="14">听音与机械轴节拍</text>
    <text class="wk-k-soft" x="202" y="146" font-size="11.5">真人发音 + 例句朗读</text>
    <text class="wk-k-soft" x="202" y="164" font-size="11.5">5 款录音室机械轴采样</text>
    <text class="wk-k-soft" x="202" y="182" font-size="11.5">断网自动回退离线合成</text>
    <rect x="348" y="78" width="144" height="122" rx="8" fill="#326b91" fill-opacity="0.09" stroke="#326b91" stroke-opacity="0.35" />
    <text x="362" y="102" font-size="11" font-weight="700" fill="#326b91" font-family="ui-monospace,monospace">03 / MOTOR</text>
    <text class="wk-k-head" x="362" y="124" font-size="14">指尖肌肉记忆</text>
    <text class="wk-k-soft" x="362" y="146" font-size="11.5">60fps 立体机械键盘</text>
    <text class="wk-k-soft" x="362" y="164" font-size="11.5">十指分区色彩联动引导</text>
    <text class="wk-k-soft" x="362" y="182" font-size="11.5">贝塞尔弧线击键轨迹</text>
    <rect x="508" y="78" width="144" height="122" rx="8" fill="#8b641f" fill-opacity="0.09" stroke="#8b641f" stroke-opacity="0.35" />
    <text x="522" y="102" font-size="11" font-weight="700" fill="#8b641f" font-family="ui-monospace,monospace">04 / CONTEXT</text>
    <text class="wk-k-head" x="522" y="124" font-size="14">词·句·文真实语境</text>
    <text class="wk-k-soft" x="522" y="146" font-size="11.5">46 篇双语同步短文</text>
    <text class="wk-k-soft" x="522" y="164" font-size="11.5">外刊网页一键按需提词</text>
    <text class="wk-k-soft" x="522" y="182" font-size="11.5">错词自动入本地生词本</text>
  </svg>
  <figcaption><strong>图 1：WordKey 多感官词汇训练闭环</strong> — 把英语单词记忆融入每一次清脆的键盘敲击，告别枯燥划卡片与死记硬背。</figcaption>
</figure>

---

## 一、为什么我们做了 WordKey？

打开手机背词 App 刷了半小时，合上屏幕却拼不出几个完整单词；读英文技术文档或外刊时频繁切标签查词，看完转头就忘——这是无数英语学习者、家长和开发者反复遇到的痛点。

**WordKey** 是一款基于 **Chrome Manifest V3** 打造的轻量级、纯离线英语打字与网页提词插件。它把**「视觉拼写 + 真人听音 + 指尖肌肉记忆 + 同步短文语境」**合而为一：

- 每次按下按键，眼睛同步看到字母流与音节/词根拆解；
- 耳朵听到清晰真人读音与真实机械轴体敲击声；
- 十指记住标准键位轨迹，形成比单纯“看一眼选 A/B/C/D”深刻得多的记忆留存。

---

## 二、60fps 立体机械键盘与双手动态指法：边背单词，边练成标准盲打

不同于只给一个静态输入框的背词工具，WordKey 在**全屏练习工作台**与 **Chrome 侧边栏** 中都内置了 60fps 立体机械键盘与双手动态指法引导：

- **十指分区色彩联动**：小指、无名指、中指、食指、拇指分别对应不同柔和色标；当前待输入字母与对应手指同步高亮，一眼看懂该用哪根手指。
- **贝塞尔弧线光点与双手实时弯曲**：需要跨越基准键位（`ASDF` / `JKL;`）时，键盘上方会划出流畅的贝塞尔弧线光点，下方双手轮廓同步演示伸展与击键波纹，零基础小学生也能自然养成规范盲打习惯。
- **5 款录音室机械轴体真实采样**：内置 **Cherry MX 茶轴、Holy Panda 圣熊猫、Gateron 墨黑轴、Topre 静电容、Cherry MX 青轴** 真实音效以及清脆通关提示音，让每一次背词都自带愉悦节拍。
- **默写模式 + 一键打印 A4 默写单**：支持隐藏拼写、看中文释义听音盲打；学完一组还能一键排版为整洁的 **A4 纸质默写单**，直接打印供家长检查或课后巩固。

<figure class="wk-fig">
  <svg viewBox="0 0 680 236" role="img" aria-label="WordKey 60fps 立体机械键盘十指分区色彩与贝塞尔击键轨迹示意图">
    <rect class="wk-k-bg" x="8" y="8" width="664" height="220" rx="10" />
    <text class="wk-k-muted" x="28" y="32" font-size="11" font-family="ui-monospace,monospace" letter-spacing="1.2">TOUCH TYPING FINGER ZONES · HOME ROW (ASDF / JKL;) &amp; BEZIER KEY ARC</text>
    <!-- Row 1: Q W E R T Y U I O P -->
    <g font-family="ui-monospace,monospace" font-size="13" font-weight="700" text-anchor="middle">
      <rect x="44" y="48" width="52" height="38" rx="6" fill="#c97a63" fill-opacity="0.22" stroke="#c97a63" /><text class="wk-k-head" x="70" y="72">Q</text>
      <rect x="102" y="48" width="52" height="38" rx="6" fill="#c99a45" fill-opacity="0.22" stroke="#c99a45" /><text class="wk-k-head" x="128" y="72">W</text>
      <rect x="160" y="48" width="52" height="38" rx="6" fill="#4f8f72" fill-opacity="0.22" stroke="#4f8f72" /><text class="wk-k-head" x="186" y="72">E</text>
      <rect x="218" y="48" width="52" height="38" rx="6" fill="#326b91" fill-opacity="0.22" stroke="#326b91" /><text class="wk-k-head" x="244" y="72">R</text>
      <rect x="276" y="48" width="52" height="38" rx="6" fill="#326b91" fill-opacity="0.22" stroke="#326b91" /><text class="wk-k-head" x="302" y="72">T</text>
      <rect x="342" y="48" width="52" height="38" rx="6" fill="#5e6fa8" fill-opacity="0.22" stroke="#5e6fa8" /><text class="wk-k-head" x="368" y="72">Y</text>
      <rect x="400" y="48" width="52" height="38" rx="6" fill="#5e6fa8" fill-opacity="0.34" stroke="#5e6fa8" stroke-width="2" /><text class="wk-k-head" x="426" y="72">U</text>
      <rect x="458" y="48" width="52" height="38" rx="6" fill="#4f8f72" fill-opacity="0.22" stroke="#4f8f72" /><text class="wk-k-head" x="484" y="72">I</text>
      <rect x="516" y="48" width="52" height="38" rx="6" fill="#c99a45" fill-opacity="0.22" stroke="#c99a45" /><text class="wk-k-head" x="542" y="72">O</text>
      <rect x="574" y="48" width="52" height="38" rx="6" fill="#c97a63" fill-opacity="0.22" stroke="#c97a63" /><text class="wk-k-head" x="600" y="72">P</text>
      <!-- Row 2: A S D F G H J K L ; -->
      <rect x="58" y="94" width="52" height="38" rx="6" fill="#c97a63" fill-opacity="0.22" stroke="#c97a63" /><text class="wk-k-head" x="84" y="118">A</text>
      <rect x="116" y="94" width="52" height="38" rx="6" fill="#c99a45" fill-opacity="0.22" stroke="#c99a45" /><text class="wk-k-head" x="142" y="118">S</text>
      <rect x="174" y="94" width="52" height="38" rx="6" fill="#4f8f72" fill-opacity="0.22" stroke="#4f8f72" /><text class="wk-k-head" x="200" y="118">D</text>
      <rect x="232" y="94" width="52" height="38" rx="6" fill="#326b91" fill-opacity="0.34" stroke="#326b91" stroke-width="2" /><text class="wk-k-head" x="258" y="118">F</text>
      <line x1="250" y1="126" x2="266" y2="126" stroke="#326b91" stroke-width="2" />
      <rect x="290" y="94" width="52" height="38" rx="6" fill="#326b91" fill-opacity="0.16" stroke="#326b91" /><text class="wk-k-head" x="316" y="118">G</text>
      <rect x="354" y="94" width="52" height="38" rx="6" fill="#5e6fa8" fill-opacity="0.16" stroke="#5e6fa8" /><text class="wk-k-head" x="380" y="118">H</text>
      <rect x="412" y="94" width="52" height="38" rx="6" fill="#5e6fa8" fill-opacity="0.34" stroke="#5e6fa8" stroke-width="2" /><text class="wk-k-head" x="438" y="118">J</text>
      <line x1="430" y1="126" x2="446" y2="126" stroke="#5e6fa8" stroke-width="2" />
      <rect x="470" y="94" width="52" height="38" rx="6" fill="#4f8f72" fill-opacity="0.22" stroke="#4f8f72" /><text class="wk-k-head" x="496" y="118">K</text>
      <rect x="528" y="94" width="52" height="38" rx="6" fill="#c99a45" fill-opacity="0.22" stroke="#c99a45" /><text class="wk-k-head" x="554" y="118">L</text>
      <rect x="586" y="94" width="52" height="38" rx="6" fill="#c97a63" fill-opacity="0.22" stroke="#c97a63" /><text class="wk-k-head" x="612" y="118">;</text>
      <!-- Row 3: Z X C V B N M -->
      <rect x="82" y="140" width="52" height="36" rx="6" fill="#c97a63" fill-opacity="0.18" stroke="#c97a63" /><text class="wk-k-head" x="108" y="163">Z</text>
      <rect x="140" y="140" width="52" height="36" rx="6" fill="#c99a45" fill-opacity="0.18" stroke="#c99a45" /><text class="wk-k-head" x="166" y="163">X</text>
      <rect x="198" y="140" width="52" height="36" rx="6" fill="#4f8f72" fill-opacity="0.18" stroke="#4f8f72" /><text class="wk-k-head" x="224" y="163">C</text>
      <rect x="256" y="140" width="52" height="36" rx="6" fill="#326b91" fill-opacity="0.18" stroke="#326b91" /><text class="wk-k-head" x="282" y="163">V</text>
      <rect x="314" y="140" width="52" height="36" rx="6" fill="#326b91" fill-opacity="0.14" stroke="#326b91" /><text class="wk-k-head" x="340" y="163">B</text>
      <rect x="378" y="140" width="52" height="36" rx="6" fill="#5e6fa8" fill-opacity="0.18" stroke="#5e6fa8" /><text class="wk-k-head" x="404" y="163">N</text>
      <rect x="436" y="140" width="52" height="36" rx="6" fill="#5e6fa8" fill-opacity="0.18" stroke="#5e6fa8" /><text class="wk-k-head" x="462" y="163">M</text>
      <rect x="494" y="140" width="96" height="36" rx="6" fill="#81786d" fill-opacity="0.14" stroke="#81786d" /><text class="wk-k-muted" x="542" y="162" font-size="11">SPACE · 拇指</text>
    </g>
    <!-- Bezier arc from J to U -->
    <path d="M438,108 Q410,72 426,64" fill="none" stroke="#a34a2a" stroke-width="2.4" stroke-dasharray="4,3" />
    <circle cx="426" cy="64" r="5" fill="#a34a2a" />
    <circle cx="438" cy="108" r="3.5" fill="#5e6fa8" />
    <!-- Legend -->
    <g font-size="11">
      <rect x="44" y="196" width="12" height="12" rx="2" fill="#c97a63" /><text class="wk-k-soft" x="62" y="206">小指区</text>
      <rect x="130" y="196" width="12" height="12" rx="2" fill="#c99a45" /><text class="wk-k-soft" x="148" y="206">无名指区</text>
      <rect x="226" y="196" width="12" height="12" rx="2" fill="#4f8f72" /><text class="wk-k-soft" x="244" y="206">中指区</text>
      <rect x="312" y="196" width="12" height="12" rx="2" fill="#326b91" /><text class="wk-k-soft" x="330" y="206">左手食指（F 基准）</text>
      <rect x="458" y="196" width="12" height="12" rx="2" fill="#5e6fa8" /><text class="wk-k-soft" x="476" y="206">右手食指（J → U 弧线轨迹）</text>
    </g>
  </svg>
  <figcaption><strong>图 2：立体机械键盘十指分区与弧线轨迹示意</strong> — 实时以柔和色彩区分十指键位，并在跨行击键时用贝塞尔弧线演示手指运动路径。</figcaption>
</figure>

---

## 三、13 套全学段离线词库：30,000+ 精选词条与「词·句·文」同步短文

安装扩展即自带完整本地词库包，**断网也能秒开流畅练习**，并支持按年级/单元一键跳转，以及字母序、词长序、随机洗牌等多种训练节奏：

- **小学与少儿启蒙全覆盖**：沪教牛津版小学 1–6 年级、人教版 PEP 小学 3–6 年级、外研版小学 3–6 年级、**美国小学 K–5 核心 2,200 词**（完整 K–G5 分级）、**RAZ 分级阅读 AA–G**（1,917 词）。
- **经典词根系统扩词**：完整收录《*Word Power Made Easy*》12 大主题单元（1,727 个拉丁/希腊词根核心词），逐词标注词根拆解、美/英双音标、语境例句与中文译文。
- **进阶考试与职场必备**：大学英语 CET-4、CET-6、IELTS 雅思、TOEFL 托福、考研 2024 核心词、Oxford 5000，以及程序员高频英语词库。
- **46 篇双语同步短文 + 全文朗读**：每学完一组重点词，可直接原地展开「同步短文」，把刚敲过的生词放回真实英文故事中复读巩固，点击任意例句或段落即可流畅朗读。

---

## 四、阅读即练习：网页按需提词、侧边栏跟打与艾宾浩斯复习

背词不该被困在孤立的题库里。当你在 Chrome 中阅读英文技术博客、海外新闻、官方文档或学术论文时，WordKey 可以无缝成为你的随身伴读助手：

- **一键按需提取当前网页生词**：点击扩展图标或在 Chrome 侧边栏点击「提当前页」，插件会在本地自动过滤常见停用词并匹配离线词典释义，瞬间把眼前这篇文章变成今天的专属练习队列。
- **零侵入架构 + 可选划词气泡**：默认遵循最小权限原则，不向网页注入脚本、零页面卡顿、安装无高危权限提示；如果你习惯阅读时随手查词，也可以在设置中一键开启基于 Shadow DOM 隔离的悬浮划词气泡。
- **自动错词收录与艾宾浩斯默写**：练习中敲错的单词会自动进入本地生词本，结合艾宾浩斯复习节律随时发起「默写生词本」，专攻真正容易忘的薄弱词汇。

<figure class="wk-fig">
  <svg viewBox="0 0 680 186" role="img" aria-label="WordKey 网页按需提词与 Chrome 侧边栏同步训练闭环流程图">
    <rect class="wk-k-bg" x="8" y="8" width="664" height="170" rx="10" />
    <text class="wk-k-muted" x="28" y="32" font-size="11" font-family="ui-monospace,monospace" letter-spacing="1.2">ZERO-INJECTION WORKFLOW · FROM READING TO MUSCLE MEMORY</text>
    <rect x="26" y="52" width="136" height="96" rx="8" fill="#315f59" fill-opacity="0.1" stroke="#315f59" stroke-opacity="0.45" />
    <text class="wk-k-head" x="94" y="80" text-anchor="middle" font-size="13.5">1. 阅读英文网页</text>
    <text class="wk-k-soft" x="94" y="102" text-anchor="middle" font-size="11">文档 / 论文 / 外刊</text>
    <text class="wk-k-soft" x="94" y="120" text-anchor="middle" font-size="11">默认零脚本注入</text>
    <text class="wk-k-muted" x="176" y="104" text-anchor="middle" font-size="16">→</text>
    <rect x="190" y="52" width="136" height="96" rx="8" fill="#326b91" fill-opacity="0.1" stroke="#326b91" stroke-opacity="0.45" />
    <text class="wk-k-head" x="258" y="80" text-anchor="middle" font-size="13.5">2. 按需提词 / 划词</text>
    <text class="wk-k-soft" x="258" y="102" text-anchor="middle" font-size="11">过滤停用词 + 本地词典</text>
    <text class="wk-k-soft" x="258" y="120" text-anchor="middle" font-size="11">可选 Shadow DOM 气泡</text>
    <text class="wk-k-muted" x="340" y="104" text-anchor="middle" font-size="16">→</text>
    <rect x="354" y="52" width="136" height="96" rx="8" fill="#a34a2a" fill-opacity="0.1" stroke="#a34a2a" stroke-opacity="0.45" />
    <text class="wk-k-head" x="422" y="80" text-anchor="middle" font-size="13.5">3. 侧边栏直接跟打</text>
    <text class="wk-k-soft" x="422" y="102" text-anchor="middle" font-size="11">不切标签、不打断心流</text>
    <text class="wk-k-soft" x="422" y="120" text-anchor="middle" font-size="11">听音 + 盲打 + 语境例句</text>
    <text class="wk-k-muted" x="504" y="104" text-anchor="middle" font-size="16">→</text>
    <rect x="518" y="52" width="136" height="96" rx="8" fill="#8b641f" fill-opacity="0.1" stroke="#8b641f" stroke-opacity="0.45" />
    <text class="wk-k-head" x="586" y="80" text-anchor="middle" font-size="13.5">4. 本地生词本复习</text>
    <text class="wk-k-soft" x="586" y="102" text-anchor="middle" font-size="11">错词自动收录</text>
    <text class="wk-k-soft" x="586" y="120" text-anchor="middle" font-size="11">艾宾浩斯循环默写</text>
    <text class="wk-k-muted" x="28" y="166" font-size="10.5" font-family="ui-monospace,monospace">100% 本地存储于 chrome.storage.local · 零开发者后台 · 可选 BYOK 个人 API 语境精讲</text>
  </svg>
  <figcaption><strong>图 3：阅读即练习的零侵入工作流</strong> — 从外刊网页按需提词、划词查译到 Chrome 侧边栏跟打与错词复习，全程不打断阅读心流。</figcaption>
</figure>

---

## 五、纯本地隐私守护 + 可选 BYOK 个人 AI 语境释义

我们认为，一款真正好用的学习工具应当**干净、克制、尊重边界**：

- **零账号、零云端追踪**：WordKey 不要求注册登录、不设开发者后台、不收集浏览历史；你的所有词表进度、错题记录与自定义设置 100% 存储在浏览器本地（`chrome.storage.local`）。完整隐私说明可随时查阅 [WordKey Chrome Extension Privacy Policy](/wordKey_privacy/)。
- **可选 BYOK（Bring Your Own Key）个人 AI 语境释义**：针对希望深入拆解长难句或一词多义的进阶读者，我们在全屏工作台提供了可选的「设置 · BYOK」入口——你可以填入自己的 **DeepSeek、OpenAI 兼容接口或 Google Gemini** API Key，请求从你的浏览器直连官方接口，密钥仅保存在本地，绝不经过第三方中转服务器。

---

## 六、三步开启你的第一次键盘背词

现在即可前往 Chrome 应用商店免费安装，只需 1 分钟上手：

<div class="wk-steps">
  <div class="wk-step-card">
    <span class="wk-step-num">STEP 01</span>
    <strong>一键安装并固定图标</strong>
    <p>在 Chrome 商店搜索「WordKey」或点击下方链接添加到浏览器，建议将扩展图标固定到工具栏方便随时唤起。</p>
  </div>
  <div class="wk-step-card">
    <span class="wk-step-num">STEP 02</span>
    <strong>选择词库开启全屏盲打</strong>
    <p>打开全屏练习工作台挑选目标词库（如美国小学 K–5、Word Power 词根、雅思或程序员词库），按 <code>Tab</code> 重听发音、按 <code>Esc</code> 快速重输。</p>
  </div>
  <div class="wk-step-card">
    <span class="wk-step-num">STEP 03</span>
    <strong>阅读外刊时侧边栏即提即练</strong>
    <p>浏览英文文章时打开 Chrome 侧边栏，点击「提当前页」，把眼前真实读到的生词直接转成今天的跟打词表。</p>
  </div>
</div>

### 适用人群与推荐词库组合

| 使用人群 | 推荐内置词库 | 核心高效用法 |
| :--- | :--- | :--- |
| **小学生与亲子伴学家长** | 沪教 / 人教 / 外研小学词库、美国小学 K–5、RAZ AA–G | 60fps 双手动画养成正确盲打指法 + 双语短文听读 + 一键打印 A4 默写单 |
| **四六级 / 雅思 / 托福 / 考研党** | CET-4/6、IELTS、TOEFL、考研 2024、Word Power 词根 | 盲打拼写杜绝提笔忘字 + 错词自动入生词本 + 艾宾浩斯循环默写 |
| **程序员与英文外刊读者** | 程序员高频词库、Oxford 5000 + 当前网页按需提词 | 阅读英文技术文档时侧边栏即提即练 + 可选 BYOK AI 语境精讲 |

---

<div class="wk-cta">
  <div class="wk-cta-copy">
    <strong>立即安装体验 WordKey Chrome 扩展</strong>
    <span>如果 WordKey 帮到了你或孩子的英语学习，欢迎在 Chrome 应用商店留下五星好评与建议，也欢迎分享给身边的朋友与学习伙伴。</span>
  </div>
  <div class="wk-cta-actions">
    <a class="wk-btn-primary" href="https://chromewebstore.google.com/detail/iojhmhhfojajolmjaehcajahbocnclml?utm_source=item-share-cb" target="_blank" rel="noopener noreferrer">Chrome 应用商店免费获取 ↗</a>
    <a class="wk-btn-secondary" href="/wordKey_privacy/">查看隐私政策</a>
  </div>
</div>
