import { ArrowDown, ArrowUp, BookOpen, Database, MapPin, Sparkles, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { RESOURCES, WONDERS } from '../data/citiesAndWonders';
import { REGION_NAMES, pickLang, prefName } from '../data/i18n';
import { PREFECTURES } from '../data/prefectures';
import { Lang, PrefectureData } from '../types';

export type AlmanacSortKey =
  | 'gdpTrillion'
  | 'popThousands'
  | 'mfgTrillion'
  | 'agriHundredM'
  | 'scienceIndex'
  | 'cultureIndex'
  | 'incomeTenK'
  | 'agingPct'
  | 'lifeExpectancy';

interface AlmanacModalProps {
  open: boolean;
  lang: Lang;
  initialSort?: AlmanacSortKey;
  highlightPrefId?: string | null;
  onClose: () => void;
  onFlyToLatLon: (lat: number, lon: number, zoom?: number) => void;
}

export function AlmanacModal({
  open,
  lang,
  initialSort = 'gdpTrillion',
  highlightPrefId,
  onClose,
  onFlyToLatLon,
}: AlmanacModalProps) {
  const [tab, setTab] = useState<'ledger' | 'wonders' | 'sources'>('ledger');
  const [sortKey, setSortKey] = useState<AlmanacSortKey>(initialSort);
  const [sortDesc, setSortDesc] = useState(true);

  useEffect(() => {
    if (open) {
      setSortKey(initialSort);
      setSortDesc(true);
      setTab('ledger');
    }
  }, [open, initialSort]);

  const sortedPrefs = useMemo(() => {
    return [...PREFECTURES].sort((a, b) => {
      const diff = a[sortKey] - b[sortKey];
      return sortDesc ? -diff : diff;
    });
  }, [sortKey, sortDesc]);

  if (!open) return null;

  const handleSort = (key: AlmanacSortKey) => {
    if (sortKey === key) {
      setSortDesc(!sortDesc);
    } else {
      setSortKey(key);
      setSortDesc(true);
    }
  };

  const columns: { key: AlmanacSortKey; zh: string; ja: string; en: string; render: (p: PrefectureData) => string }[] = [
    { key: 'gdpTrillion', zh: 'GDP (金币)', ja: 'GDP', en: 'GDP (Gold)', render: (p) => `¥${p.gdpTrillion.toFixed(1)}T` },
    {
      key: 'popThousands',
      zh: '人口',
      ja: '人口',
      en: 'Pop',
      render: (p) =>
        lang === 'en'
          ? p.popThousands >= 1000
            ? `${(p.popThousands / 1000).toFixed(2)}M`
            : `${p.popThousands}k`
          : `${(p.popThousands / 10).toFixed(1)}万`,
    },
    { key: 'mfgTrillion', zh: '制造业 (产能)', ja: '製造出荷', en: 'Mfg (Prod)', render: (p) => `¥${p.mfgTrillion.toFixed(1)}T` },
    {
      key: 'agriHundredM',
      zh: '农渔 (食物)',
      ja: '農林水産',
      en: 'Agri (Food)',
      render: (p) =>
        lang === 'en'
          ? p.agriHundredM >= 10000
            ? `¥${(p.agriHundredM / 10000).toFixed(2)}T`
            : `¥${(p.agriHundredM / 10).toFixed(0)}B`
          : `¥${p.agriHundredM}亿`,
    },
    { key: 'scienceIndex', zh: '科研', ja: '科学', en: 'Science', render: (p) => String(p.scienceIndex) },
    { key: 'cultureIndex', zh: '文化', ja: '文化', en: 'Culture', render: (p) => String(p.cultureIndex) },
    {
      key: 'incomeTenK',
      zh: '人均所得',
      ja: '所得',
      en: 'Income',
      render: (p) => (lang === 'en' ? `¥${(p.incomeTenK / 100).toFixed(2)}M` : `¥${p.incomeTenK}万`),
    },
    { key: 'agingPct', zh: '老龄化率', ja: '高齢化', en: '65+ %', render: (p) => `${p.agingPct.toFixed(1)}%` },
    { key: 'lifeExpectancy', zh: '寿命', ja: '寿命', en: 'Life Exp', render: (p) => `${p.lifeExpectancy.toFixed(1)}y` },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[82vh] flex flex-col rounded-lg bg-[#0d1421] border border-[#c9a86a]/35 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 py-3.5 border-b border-[#c9a86a]/20 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <BookOpen className="w-4 h-4 text-[#e2b659]" />
            <h2 className="font-display text-base md:text-lg font-bold tracking-wider text-[#f5e3bc]">
              {lang === 'zh'
                ? 'NIPPONCIV 文明年鉴'
                : lang === 'ja'
                  ? 'NIPPONCIV 文明年鑑'
                  : 'NIPPONCIV Almanac & Data Ledger'}
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-md bg-[#141e2e] border border-white/5">
            <TabButton active={tab === 'ledger'} onClick={() => setTab('ledger')}>
              {lang === 'zh' ? '47 都道府县排行' : lang === 'ja' ? '47都道府県データ' : '47 Prefectures'}
            </TabButton>
            <TabButton active={tab === 'wonders'} onClick={() => setTab('wonders')}>
              {lang === 'zh' ? '奇观与特产资源' : lang === 'ja' ? '遺産・資源一覧' : 'Wonders & Resources'}
            </TabButton>
            <TabButton active={tab === 'sources'} onClick={() => setTab('sources')}>
              {lang === 'zh' ? '数据来源与映射' : lang === 'ja' ? 'データ出典と設計' : 'Data Sources'}
            </TabButton>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Almanac"
            className="p-1.5 rounded hover:bg-white/5 text-[#9c9487] hover:text-[#f5e3bc] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-auto civ-scroll">
          {tab === 'ledger' && (
            <table className="w-full text-left border-collapse text-xs">
              <thead className="sticky top-0 z-10 bg-[#121c2c] border-b border-[#c9a86a]/20 text-[#b4ab9c]">
                <tr>
                  <th className="py-2.5 px-3 font-medium w-10">#</th>
                  <th className="py-2.5 px-3 font-medium">
                    {lang === 'zh' ? '都道府县' : lang === 'ja' ? '都道府県' : 'Prefecture'}
                  </th>
                  <th className="py-2.5 px-2 font-medium hidden md:table-cell">
                    {lang === 'zh' ? '地区' : lang === 'ja' ? '地方' : 'Region'}
                  </th>
                  {columns.map((col) => {
                    const isSorted = sortKey === col.key;
                    return (
                      <th key={col.key} className="py-2.5 px-2.5 font-medium text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleSort(col.key)}
                          className={`inline-flex items-center gap-1 hover:text-[#f7e2b3] cursor-pointer ${
                            isSorted ? 'text-[#f0c45d]' : ''
                          }`}
                        >
                          <span>{col[lang]}</span>
                          {isSorted &&
                            (sortDesc ? (
                              <ArrowDown className="w-3 h-3" />
                            ) : (
                              <ArrowUp className="w-3 h-3" />
                            ))}
                        </button>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {sortedPrefs.map((p, idx) => {
                  const isHighlighted = highlightPrefId === p.id;
                  return (
                    <tr
                      key={p.id}
                      onClick={() => {
                        onFlyToLatLon(p.lat, p.lon, 1.3);
                        onClose();
                      }}
                      className={`cursor-pointer transition-colors ${
                        isHighlighted
                          ? 'bg-[#d4a853]/18 hover:bg-[#d4a853]/25'
                          : 'hover:bg-white/5'
                      }`}
                    >
                      <td className="py-2 px-3 font-mono-tabular text-[#8b8478]">{idx + 1}</td>
                      <td className="py-2 px-3 font-medium text-[#f2eadb] whitespace-nowrap">
                        {prefName(p, lang)}
                        {lang !== 'ja' && (
                          <span className="ml-1.5 text-[11px] font-normal text-[#878073]">
                            {p.nameJa}
                          </span>
                        )}
                      </td>
                      <td className="py-2 px-2 text-[#9b9384] hidden md:table-cell whitespace-nowrap">
                        {pickLang(REGION_NAMES[p.region], lang)}
                      </td>
                      {columns.map((col) => (
                        <td
                          key={col.key}
                          className={`py-2 px-2.5 text-right font-mono-tabular whitespace-nowrap ${
                            sortKey === col.key ? 'text-[#f7df9f] font-semibold' : 'text-[#d4cdc0]'
                          }`}
                        >
                          {col.render(p)}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {tab === 'wonders' && (
            <div className="p-5 space-y-6">
              <div>
                <h3 className="text-xs font-semibold text-[#e6bc62] mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  {lang === 'zh'
                    ? `日本自然与世界奇观 (${WONDERS.length})`
                    : lang === 'ja'
                      ? `日本の自然・世界遺産 (${WONDERS.length})`
                      : `Japanese Natural & World Wonders (${WONDERS.length})`}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {WONDERS.map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => {
                        onFlyToLatLon(w.lat, w.lon, 1.65);
                        onClose();
                      }}
                      className="p-3.5 rounded-md bg-[#121b2b] hover:bg-[#19253a] border border-[#c9a86a]/20 text-left transition-colors cursor-pointer space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#f5e4be]">
                          {lang === 'zh' ? w.nameZh : lang === 'ja' ? w.nameJa : w.nameEn}
                        </span>
                        <span className="text-[11px] text-[#9b9384]">
                          {w.kind === 'natural'
                            ? lang === 'zh'
                              ? '自然奇观'
                              : lang === 'ja'
                                ? '自然遺産'
                                : 'Natural'
                            : lang === 'zh'
                              ? '世界奇观'
                              : lang === 'ja'
                                ? '世界遺産'
                                : 'World'}
                        </span>
                      </div>
                      <div className="text-[11px] font-mono-tabular text-[#e2b659]">
                        {lang === 'zh' ? w.bonusZh : lang === 'ja' ? w.bonusJa : w.bonusEn}
                      </div>
                      <p className="text-xs text-[#bfb7a8] leading-relaxed">
                        {lang === 'zh' ? w.descZh : lang === 'ja' ? w.descJa : w.descEn}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-[#9fc5e8] mb-3 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {lang === 'zh'
                    ? `奢侈与战略资源节点 (${RESOURCES.length})`
                    : lang === 'ja'
                      ? `高級・戦略資源ノード (${RESOURCES.length})`
                      : `Luxury & Strategic Resource Nodes (${RESOURCES.length})`}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  {RESOURCES.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => {
                        onFlyToLatLon(r.lat, r.lon, 1.55);
                        onClose();
                      }}
                      className="p-2.5 rounded-md bg-[#121b2b] hover:bg-[#19253a] border border-white/8 flex items-center gap-3 text-left transition-colors cursor-pointer"
                    >
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-display text-xs font-bold shrink-0 border ${
                          r.kind === 'luxury'
                            ? 'bg-[#2a1830] border-[#d985cb]/50 text-[#f7d5f1]'
                            : 'bg-[#12263a] border-[#61c2eb]/50 text-[#d3f2ff]'
                        }`}
                      >
                        {r.symbol}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-[#f0e8d8] truncate">
                          {lang === 'zh' ? r.nameZh : lang === 'ja' ? r.nameJa : r.nameEn}
                        </div>
                        <div className="text-[11px] font-mono-tabular text-[#968f82] truncate">
                          {r.yieldBonus}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'sources' && (
            <div className="p-6 max-w-3xl space-y-5 text-sm text-[#d4cdc0] leading-relaxed">
              <div>
                <h3 className="font-display text-base font-bold text-[#f5e3bc] mb-1.5 flex items-center gap-2">
                  <Database className="w-4 h-4 text-[#e2b659]" />
                  {lang === 'zh'
                    ? '从真实日本公共统计到《文明》4X地图的映射逻辑'
                    : lang === 'ja'
                      ? '日本の公的統計からシヴィライゼーション4Xマップへの変換設計'
                      : 'Translating Real Japanese Public Data into a 4X Civilization Map'}
                </h3>
                <p className="text-xs text-[#b5ad9f] leading-relaxed">
                  {lang === 'zh'
                    ? '灵感致敬 Andrej Karpathy 的 USACIV：本应用以等比例投影构建覆盖北海道至冲绳的日本六边形地图（每格约15–18公里），将日本47都道府县的真实经济、人口、产业、科研、基建与自然灾害统计一一映射为经典的4X策略游戏地块产出与14种分析透镜。'
                    : lang === 'ja'
                      ? 'Andrej Karpathy の USACIV に着想を得て、北海道から沖縄までの日本列島を六角形ヘックスグリッド（約15〜18km解像度）で再構築。47都道府県の経済・人口・製造・科研・防災・電力データを4X戦略ゲームの産出値と14のマップレンズに変換しています。'
                      : 'Inspired by Andrej Karpathy’s USACIV, NIPPONCIV projects the entire Japanese archipelago (Hokkaido to Okinawa) onto a ~15–18 km hex grid, translating real prefectural statistics from Japanese ministries into 4X Civilization yields, specialized districts, and 14 analytical map lenses.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <SourceCard
                  title={
                    lang === 'zh'
                      ? '金币 Gold ← 县内总生产 (GDP)'
                      : lang === 'ja'
                        ? 'ゴールド ← 県内総生産 (GDP)'
                        : 'Gold ← Prefectural Real GDP'
                  }
                  source={
                    lang === 'zh'
                      ? '内阁府 县民经济计算 (Cabinet Office SNA)'
                      : lang === 'ja'
                        ? '内閣府 県民経済計算 (SNA)'
                        : 'Cabinet Office — Prefectural Accounts (SNA)'
                  }
                  detail={
                    lang === 'zh'
                      ? '东京都约 ¥115.7兆占全国近20%，大阪府、爱知县、神奈川县紧随其后。'
                      : lang === 'ja'
                        ? '東京都は約115.7兆円で全国の約2割を占め、大阪府・愛知県・神奈川県が続きます。'
                        : 'Tokyo (~¥115.7T) generates nearly 20% of national GDP, followed by Osaka, Aichi & Kanagawa.'
                  }
                />
                <SourceCard
                  title={
                    lang === 'zh'
                      ? '生产力 Production ← 制造品出货额'
                      : lang === 'ja'
                        ? '生産力 ← 製造品出荷額等'
                        : 'Production ← Manufacturing Output'
                  }
                  source={
                    lang === 'zh'
                      ? '经济产业省 工业统计调查 (METI)'
                      : lang === 'ja'
                        ? '経済産業省 工業統計調査 (METI)'
                        : 'Ministry of Economy, Trade & Industry (METI)'
                  }
                  detail={
                    lang === 'zh'
                      ? '爱知县（丰田汽车与中京工业带）以 ¥51.8兆稳居全国制造业产出第一。'
                      : lang === 'ja'
                        ? '愛知県（中京工業地帯・自動車産業）が51.8兆円で45年以上連続全国1位。'
                        : 'Aichi Prefecture leads Japan at ¥51.8T anchored by Toyota and Chukyo precision manufacturing.'
                  }
                />
                <SourceCard
                  title={
                    lang === 'zh'
                      ? '食物 Food ← 农林水产总产值'
                      : lang === 'ja'
                        ? '食料 ← 農林水産業産出額'
                        : 'Food ← Agriculture & Fisheries'
                  }
                  source={
                    lang === 'zh'
                      ? '农林水产省 生产农业所得统计 (MAFF)'
                      : lang === 'ja'
                        ? '農林水産省 生産農業所得統計 (MAFF)'
                        : 'Ministry of Agriculture, Forestry & Fisheries (MAFF)'
                  }
                  detail={
                    lang === 'zh'
                      ? '北海道以超 ¥1.32兆农渔产值稳居粮仓首位，鹿儿岛、茨城、千叶、新潟紧随其后。'
                      : lang === 'ja'
                        ? '北海道が1.32兆円超で最大の食料基地となり、鹿児島・茨城・千葉・新潟が続きます。'
                        : 'Hokkaido dominates national food output (¥1.32T+), followed by Kagoshima, Ibaraki, Chiba & Niigata.'
                  }
                />
                <SourceCard
                  title={
                    lang === 'zh'
                      ? '科技 Science ← 研发投入与半导体群'
                      : lang === 'ja'
                        ? '科学 ← 研究開発・先端半導体拠点'
                        : 'Science ← R&D & Semiconductor Clusters'
                  }
                  source={
                    lang === 'zh'
                      ? '文部科学省 / 特许厅 (MEXT / JPO)'
                      : lang === 'ja'
                        ? '文部科学省・特許庁 (MEXT / JPO)'
                        : 'MEXT Science Indicators & Japan Patent Office'
                  }
                  detail={
                    lang === 'zh'
                      ? '覆盖东京大学群、茨城筑波科学城、京都诺奖大学群、熊本TSMC硅岛与千岁Rapidus。'
                      : lang === 'ja'
                        ? '東京・つくば研究学園都市・京都・熊本シリコンアイランド・千歳Rapidusを反映。'
                        : 'Captures Tokyo, Tsukuba Science City, Kyoto research labs, Kumamoto TSMC & Chitose Rapidus.'
                  }
                />
                <SourceCard
                  title={
                    lang === 'zh'
                      ? '电力电网 ← 50Hz/60Hz 历史分界'
                      : lang === 'ja'
                        ? '電力網 ← 東西50Hz/60Hz周波数境界'
                        : 'Power Grid ← 50Hz / 60Hz Divide'
                  }
                  source={
                    lang === 'zh'
                      ? '资源能源厅 (ANRE / OCCTO)'
                      : lang === 'ja'
                        ? '資源エネルギー庁・電力広域的運営推進機関'
                        : 'Agency for Natural Resources & Energy (ANRE)'
                  }
                  detail={
                    lang === 'zh'
                      ? '以新潟糸鱼川至静冈富士川为界，明治时期分别引入德制50Hz与美制60Hz发电机沿用至今。'
                      : lang === 'ja'
                        ? '糸魚川〜富士川を境に、明治期のドイツ製50Hzと米国製60Hz発電機の歴史が今も残ります。'
                        : 'Historic Meiji-era split along Itoigawa–Fujikawa: 50Hz East Japan vs 60Hz West Japan.'
                  }
                />
                <SourceCard
                  title={
                    lang === 'zh'
                      ? '地震与气候 ← 地质与气象观测'
                      : lang === 'ja'
                        ? '防災・気候 ← 地震ハザードと降雪観測'
                        : 'Seismic & Snowfall ← J-SHIS & JMA'
                  }
                  source={
                    lang === 'zh'
                      ? '气象厅 / 防灾科研所 (JMA / NIED)'
                      : lang === 'ja'
                        ? '気象庁・防災科学技術研究所 (JMA / NIED)'
                        : 'Japan Meteorological Agency (JMA) & NIED J-SHIS'
                  }
                  detail={
                    lang === 'zh'
                      ? '直观呈现南海海槽与首都直下型地震高风险带，以及日本海侧冬季豪雪地带。'
                      : lang === 'ja'
                        ? '南海トラフ・首都直下地震リスクと日本海側の豪雪地帯を視覚化しています。'
                        : 'Visualizes Nankai Trough seismic risk alongside the dramatic Sea of Japan snowfall belt.'
                  }
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
        active
          ? 'bg-[#c9a04d]/25 text-[#fff0ca]'
          : 'text-[#a39b8d] hover:text-[#eee6d6]'
      }`}
    >
      {children}
    </button>
  );
}

function SourceCard({
  title,
  source,
  detail,
}: {
  title: string;
  source: string;
  detail: string;
}) {
  return (
    <div className="p-3.5 rounded-md bg-[#121b2b] border border-white/8 space-y-1">
      <div className="font-semibold text-[#f3e2bc]">{title}</div>
      <div className="text-[11px] font-mono-tabular text-[#8da8c4]">{source}</div>
      <p className="text-[#bdb5a6] leading-relaxed">{detail}</p>
    </div>
  );
}
