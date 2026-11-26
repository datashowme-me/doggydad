import { ArrowUpRight, Compass, Sparkles, X } from 'lucide-react';
import { DISTRICT_NAMES, REGION_NAMES, TERRAIN_NAMES, pickLang, prefName } from '../data/i18n';
import { PREFECTURE_MAP } from '../data/prefectures';
import { HexTile, Lang } from '../types';

interface InspectorPanelProps {
  tile: HexTile | null;
  lang: Lang;
  onClose: () => void;
  onOpenAlmanacForPref: (prefId: string) => void;
  onJumpNextWonder: () => void;
}

export function InspectorPanel({
  tile,
  lang,
  onClose,
  onOpenAlmanacForPref,
  onJumpNextWonder,
}: InspectorPanelProps) {
  if (!tile) return null;

  const pref = tile.prefectureId ? PREFECTURE_MAP[tile.prefectureId] : null;
  const terrainLabel = pickLang(TERRAIN_NAMES[tile.terrain], lang);

  return (
    <aside className="fixed top-16 right-4 z-20 w-[328px] max-h-[calc(100vh-14.5rem)] flex flex-col rounded-lg bg-[#0d1420]/94 backdrop-blur-md border border-[#c9a86a]/28 shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#c9a86a]/15 flex items-start justify-between gap-3 shrink-0">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2">
            <h2 className="font-display text-lg font-bold text-[#f6e5bf] truncate">
              {tile.city
                ? lang === 'zh'
                  ? tile.city.nameZh
                  : lang === 'ja'
                    ? tile.city.nameJa
                    : tile.city.nameEn
                : pref
                  ? prefName(pref, lang)
                  : terrainLabel}
            </h2>
            {pref && tile.city && (
              <span className="text-xs text-[#b8ae9c] truncate">{prefName(pref, lang)}</span>
            )}
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-[#9b9384]">
            {pref && <span>{pickLang(REGION_NAMES[pref.region], lang)}</span>}
            {pref && <span aria-hidden="true">·</span>}
            <span>{terrainLabel}</span>
            {tile.isLand && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">{tile.elevation}m</span>
              </>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inspector"
          className="p-1 rounded hover:bg-white/5 text-[#9c9487] hover:text-[#f2dfb6] transition-colors cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Inspector Body */}
      <div className="flex-1 overflow-y-auto civ-scroll px-4 py-3.5 space-y-4">
        {/* Civilization Hex Yields */}
        <div>
          <div className="text-[11px] font-medium text-[#9e9688] mb-2">
            {lang === 'zh' ? '地块文明产出' : lang === 'ja' ? 'タイル産出' : 'Tile Yields'}
          </div>
          <div className="grid grid-cols-5 gap-1.5 text-center">
            <YieldCell
              label={lang === 'zh' ? '金币' : lang === 'ja' ? '金' : 'Gold'}
              value={tile.yields.gold}
              color="#E8BA54"
            />
            <YieldCell
              label={lang === 'zh' ? '食物' : lang === 'ja' ? '食' : 'Food'}
              value={tile.yields.food}
              color="#78C968"
            />
            <YieldCell
              label={lang === 'zh' ? '产能' : lang === 'ja' ? '産' : 'Prod'}
              value={tile.yields.production}
              color="#E38243"
            />
            <YieldCell
              label={lang === 'zh' ? '科技' : lang === 'ja' ? '科' : 'Sci'}
              value={tile.yields.science}
              color="#59C1EB"
            />
            <YieldCell
              label={lang === 'zh' ? '文化' : lang === 'ja' ? '文' : 'Cult'}
              value={tile.yields.culture}
              color="#DA7BC9"
            />
          </div>
        </div>

        {/* Wonder Feature Block */}
        {tile.wonder && (
          <div className="p-3 rounded-md bg-[#1c1a14] border border-[#dfb255]/35 space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#f7dca0]">
                {lang === 'zh'
                  ? tile.wonder.nameZh
                  : lang === 'ja'
                    ? tile.wonder.nameJa
                    : tile.wonder.nameEn}
              </span>
              <span className="text-[10px] text-[#c9a86a]">
                {tile.wonder.kind === 'natural'
                  ? lang === 'zh'
                    ? '自然奇观'
                    : lang === 'ja'
                      ? '自然遺産'
                      : 'Natural Wonder'
                  : lang === 'zh'
                    ? '世界奇观'
                    : lang === 'ja'
                      ? '世界遺産'
                      : 'World Wonder'}
              </span>
            </div>
            <div className="text-[11px] font-mono-tabular text-[#e8ba54]">
              {lang === 'zh'
                ? tile.wonder.bonusZh
                : lang === 'ja'
                  ? tile.wonder.bonusJa
                  : tile.wonder.bonusEn}
            </div>
            <p className="text-xs leading-relaxed text-[#cfc6b4]">
              {lang === 'zh'
                ? tile.wonder.descZh
                : lang === 'ja'
                  ? tile.wonder.descJa
                  : tile.wonder.descEn}
            </p>
          </div>
        )}

        {/* Resource Node Block */}
        {tile.resource && (
          <div className="p-3 rounded-md bg-[#131d2c] border border-[#c9a86a]/20 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full flex items-center justify-center font-display text-sm font-bold bg-[#1d2c42] border border-[#d4a853]/45 text-[#f7e5bc] shrink-0">
              {tile.resource.symbol}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#f2e8d5]">
                {lang === 'zh'
                  ? tile.resource.nameZh
                  : lang === 'ja'
                    ? tile.resource.nameJa
                    : tile.resource.nameEn}
              </div>
              <div className="text-[11px] text-[#9c9487] font-mono-tabular">
                {tile.resource.kind === 'luxury'
                  ? lang === 'zh'
                    ? '奢侈资源'
                    : lang === 'ja'
                      ? '高級資源'
                      : 'Luxury'
                  : lang === 'zh'
                    ? '战略资源'
                    : lang === 'ja'
                      ? '戦略資源'
                      : 'Strategic'}{' '}
                · {tile.resource.yieldBonus}
              </div>
            </div>
          </div>
        )}

        {/* City Districts & Specialty */}
        {tile.city && (
          <div className="space-y-2.5 pt-1 border-t border-[#c9a86a]/15">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#e9dec8]">
                {lang === 'zh'
                  ? tile.city.specialtyZh
                  : lang === 'ja'
                    ? tile.city.specialtyJa
                    : tile.city.specialtyEn}
              </span>
            </div>
            <div className="text-[11px] text-[#a79f90] font-mono-tabular">
              {lang === 'zh' ? '文明人口等级' : lang === 'ja' ? '都市人口' : 'Civ Pop'}{' '}
              <span className="text-[#f3dfb4] font-semibold">{tile.city.civPop}</span> ·{' '}
              {lang === 'zh' ? '都市圈人口' : lang === 'ja' ? '人口規模' : 'Metro'}{' '}
              <span className="text-[#f3dfb4]">
                {lang === 'en'
                  ? tile.city.realPopTenK >= 100
                    ? `${(tile.city.realPopTenK / 100).toFixed(2)}M`
                    : `${(tile.city.realPopTenK * 10).toLocaleString()}k`
                  : `${tile.city.realPopTenK.toLocaleString()}万`}
              </span>
            </div>

            {/* Specialized Districts */}
            <div className="space-y-1">
              <div className="text-[11px] text-[#9b9384]">
                {lang === 'zh' ? '已建特色区域' : lang === 'ja' ? '特化区域' : 'Specialized Districts'}
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
                {tile.city.districts.map((d) => (
                  <span key={d} className="inline-flex items-center gap-1.5 text-[#dfd7c8]">
                    <span
                      className="w-2 h-2 rounded-sm shrink-0"
                      style={{ backgroundColor: DISTRICT_NAMES[d].color }}
                    />
                    <span>{pickLang(DISTRICT_NAMES[d], lang)}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Notable Institutions / Companies */}
            <div className="text-[11px] text-[#9b9384] leading-relaxed">
              {tile.city.notableOrgs.join(' · ')}
            </div>
          </div>
        )}

        {/* Real-World Prefecture Telemetry */}
        {pref && (
          <div className="space-y-2.5 pt-2.5 border-t border-[#c9a86a]/15">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#f0e0bc]">
                {prefName(pref, lang)}
                {lang !== 'ja' && (
                  <span className="ml-1.5 font-normal text-[#8f887b]">{pref.nameJa}</span>
                )}
              </span>
              <span className="text-[11px] font-mono-tabular text-[#8f887b]">
                JIS #{String(pref.code).padStart(2, '0')}
              </span>
            </div>

            <p className="text-xs leading-relaxed text-[#c9c1b2]">
              {lang === 'zh'
                ? pref.highlightsZh
                : lang === 'ja'
                  ? pref.highlightsJa
                  : pref.highlightsEn}
            </p>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-1 text-xs">
              <StatRow
                label={lang === 'zh' ? '县内 GDP' : lang === 'ja' ? '県内総生産' : 'Real GDP'}
                value={`¥${pref.gdpTrillion.toFixed(1)}T`}
              />
              <StatRow
                label={lang === 'zh' ? '总人口' : lang === 'ja' ? '総人口' : 'Population'}
                value={
                  lang === 'en'
                    ? pref.popThousands >= 1000
                      ? `${(pref.popThousands / 1000).toFixed(2)}M`
                      : `${pref.popThousands.toLocaleString()}k`
                    : `${(pref.popThousands / 10).toFixed(1)}万`
                }
              />
              <StatRow
                label={lang === 'zh' ? '制造业出货' : lang === 'ja' ? '製造品出荷' : 'Manufacturing'}
                value={`¥${pref.mfgTrillion.toFixed(1)}T`}
              />
              <StatRow
                label={lang === 'zh' ? '农渔产值' : lang === 'ja' ? '農林水産業' : 'Agriculture'}
                value={
                  lang === 'en'
                    ? pref.agriHundredM >= 10000
                      ? `¥${(pref.agriHundredM / 10000).toFixed(2)}T`
                      : `¥${(pref.agriHundredM / 10).toFixed(0)}B`
                    : pref.agriHundredM >= 10000
                      ? `¥${(pref.agriHundredM / 10000).toFixed(2)}T`
                      : `¥${pref.agriHundredM}${lang === 'ja' ? '億' : '亿'}`
                }
              />
              <StatRow
                label={lang === 'zh' ? '人均年所得' : lang === 'ja' ? '一人当たり所得' : 'Income / Capita'}
                value={
                  lang === 'en'
                    ? `¥${(pref.incomeTenK / 100).toFixed(2)}M`
                    : `¥${pref.incomeTenK}万`
                }
              />
              <StatRow
                label={lang === 'zh' ? '65+ 老龄化率' : lang === 'ja' ? '高齢化率' : 'Aging (65+)'}
                value={`${pref.agingPct.toFixed(1)}%`}
              />
              <StatRow
                label={lang === 'zh' ? '平均寿命' : lang === 'ja' ? '平均寿命' : 'Life Expectancy'}
                value={
                  lang === 'en'
                    ? `${pref.lifeExpectancy.toFixed(1)} yrs`
                    : `${pref.lifeExpectancy.toFixed(1)}${lang === 'ja' ? '歳' : '岁'}`
                }
              />
              <StatRow
                label={lang === 'zh' ? '地震风险' : lang === 'ja' ? '地震リスク' : 'Seismic Risk'}
                value={`${pref.seismicRisk} / 100`}
              />
              <StatRow
                label={lang === 'zh' ? '年降雪量' : lang === 'ja' ? '年間降雪' : 'Annual Snowfall'}
                value={`${pref.snowfallCm} cm`}
              />
              <StatRow
                label={lang === 'zh' ? '电网频率' : lang === 'ja' ? '電力周波数' : 'Power Grid'}
                value={`${pref.gridHz}Hz`}
              />
            </div>

            <div className="pt-1 text-[11px] text-[#9b9384]">
              {lang === 'en' ? pref.powerMixEn : pref.powerMixZh}
            </div>
          </div>
        )}

        {/* Coordinates footer */}
        <div className="pt-2 border-t border-[#c9a86a]/15 flex items-center justify-between text-[11px] font-mono-tabular text-[#847d70]">
          <span className="flex items-center gap-1">
            <Compass className="w-3 h-3" />
            {tile.lat.toFixed(2)}°N, {tile.lon.toFixed(2)}°E
          </span>
          <span>
            Hex ({tile.q}, {tile.r})
          </span>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-4 py-2.5 border-t border-[#c9a86a]/15 bg-[#0a1019]/75 flex items-center justify-between gap-2 shrink-0">
        {pref ? (
          <button
            type="button"
            onClick={() => onOpenAlmanacForPref(pref.id)}
            className="flex items-center gap-1 text-xs text-[#e5be67] hover:text-[#ffe39c] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>
              {lang === 'zh' ? '在年鉴中对比' : lang === 'ja' ? '年鑑で比較' : 'Compare in Almanac'}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        ) : (
          <span className="text-[11px] text-[#847d70]">
            {lang === 'zh' ? '点击陆地查看详情' : lang === 'ja' ? '陸地をクリック' : 'Click any land hex'}
          </span>
        )}
        <button
          type="button"
          onClick={onJumpNextWonder}
          className="flex items-center gap-1 text-xs text-[#c7c0b2] hover:text-[#f6e5bf] transition-colors cursor-pointer whitespace-nowrap"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#dfb255]" />
          <span>{lang === 'zh' ? '下一个奇观' : lang === 'ja' ? '次の遺産へ' : 'Next Wonder'}</span>
        </button>
      </div>
    </aside>
  );
}

function YieldCell({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="py-1.5 px-1 rounded bg-[#131d2c]/90 border border-white/5">
      <div className="font-mono-tabular text-sm font-semibold" style={{ color }}>
        +{value}
      </div>
      <div className="text-[10px] text-[#9b9384] mt-0.5">{label}</div>
    </div>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-[10px] text-[#8f887b]">{label}</span>
      <span className="font-mono-tabular text-xs font-medium text-[#ede6d8]">{value}</span>
    </div>
  );
}
