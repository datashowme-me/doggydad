import { ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import { LENSES } from '../data/i18n';
import { Lang, LensId, MapLayers } from '../types';

interface LensPanelProps {
  activeLens: LensId;
  onSelectLens: (lens: LensId) => void;
  layers: MapLayers;
  onToggleLayer: (key: keyof MapLayers) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  lang: Lang;
}

export function LensPanel({
  activeLens,
  onSelectLens,
  layers,
  onToggleLayer,
  collapsed,
  onToggleCollapse,
  lang,
}: LensPanelProps) {
  const currentLens = LENSES.find((l) => l.id === activeLens) ?? LENSES[0];

  if (collapsed) {
    return (
      <div className="fixed top-16 left-4 z-20">
        <button
          type="button"
          onClick={onToggleCollapse}
          className="flex items-center gap-2 px-3 py-2 rounded-md bg-[#0e1521]/92 backdrop-blur-md border border-[#c9a86a]/30 text-xs font-medium text-[#f2dfb6] hover:bg-[#172235] transition-colors shadow-lg cursor-pointer whitespace-nowrap"
        >
          <Layers className="w-3.5 h-3.5 text-[#e2b659]" />
          <span>
            {lang === 'zh'
              ? currentLens.labelZh
              : lang === 'ja'
                ? currentLens.labelJa
                : currentLens.labelEn}
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-[#a8a092]" />
        </button>
      </div>
    );
  }

  const layerItems: { key: keyof MapLayers; zh: string; ja: string; en: string }[] = [
    { key: 'shinkansen', zh: '新干线交通网', ja: '新幹線ネットワーク', en: 'Shinkansen Rail' },
    { key: 'cities', zh: '城市横幅', ja: '都市バナー', en: 'City Banners' },
    { key: 'wonders', zh: '奇观与资源', ja: '遺産・資源', en: 'Wonders & Resources' },
    { key: 'borders', zh: '都道府县边界', ja: '都道府県境界', en: 'Prefecture Borders' },
    { key: 'yields', zh: '地块产出图标', ja: 'タイル産出アイコン', en: 'Hex Yield Icons' },
    { key: 'powerDivider', zh: '50/60Hz 电网界线', ja: '50/60Hz 周波数境界', en: '50/60Hz Grid Divide' },
  ];

  return (
    <aside className="fixed top-16 left-4 bottom-4 z-20 w-[256px] max-h-[calc(100vh-5rem)] flex flex-col rounded-lg bg-[#0d1420]/92 backdrop-blur-md border border-[#c9a86a]/25 shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="px-3.5 py-2.5 flex items-center justify-between border-b border-[#c9a86a]/15 shrink-0">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-[#dfb255]" />
          <h2 className="text-xs font-semibold tracking-wide text-[#f0e2c2]">
            {lang === 'zh' ? '地图数据透镜 (14)' : lang === 'ja' ? 'マップレンズ (14)' : 'Map Lenses (14)'}
          </h2>
        </div>
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label="Collapse lens panel"
          className="p-1 rounded hover:bg-white/5 text-[#9c9487] hover:text-[#f0e2c2] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Active Lens Legend */}
      <div className="px-3.5 py-2.5 border-b border-[#c9a86a]/15 bg-[#121c2c]/65 shrink-0">
        <div className="text-[11px] leading-relaxed text-[#bdb5a6] mb-2">
          {lang === 'zh'
            ? currentLens.descZh
            : lang === 'ja'
              ? currentLens.descJa
              : currentLens.descEn}
        </div>
        <div
          className="h-2 w-full rounded-sm border border-white/10"
          style={{ background: currentLens.gradient }}
        />
        <div className="mt-1 flex items-center justify-between text-[10px] font-mono-tabular text-[#9e9688]">
          <span>{lang === 'en' ? currentLens.minLabelEn : currentLens.minLabelZh}</span>
          <span>{lang === 'en' ? currentLens.maxLabelEn : currentLens.maxLabelZh}</span>
        </div>
      </div>

      {/* Scrollable 14 Lenses + Layers */}
      <div className="flex-1 overflow-y-auto civ-scroll px-2 py-2 space-y-0.5">
        {LENSES.map((lens) => {
          const isActive = lens.id === activeLens;
          return (
            <button
              key={lens.id}
              type="button"
              onClick={() => onSelectLens(lens.id)}
              className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded text-left text-xs transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#c9a04d]/22 text-[#fff2cf] font-medium border border-[#d9b25f]/40'
                  : 'text-[#c5beb0] hover:bg-white/5 hover:text-[#f4ebd8] border border-transparent'
              }`}
            >
              <span className="truncate">
                {lang === 'zh' ? lens.labelZh : lang === 'ja' ? lens.labelJa : lens.labelEn}
              </span>
              {lens.shortcut && (
                <span className="font-mono-tabular text-[10px] text-[#8b8478] shrink-0">
                  {lens.shortcut}
                </span>
              )}
            </button>
          );
        })}

        {/* Layer Toggles */}
        <div className="pt-3 mt-2 border-t border-[#c9a86a]/15 px-1.5 pb-1">
          <div className="text-[11px] font-medium text-[#9e9688] mb-2">
            {lang === 'zh' ? '地图图层显示' : lang === 'ja' ? 'レイヤー表示' : 'Map Overlays'}
          </div>
          <div className="space-y-1">
            {layerItems.map((item) => {
              const checked = layers[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onToggleLayer(item.key)}
                  className="w-full flex items-center justify-between py-1 px-1.5 rounded hover:bg-white/5 text-xs text-[#cfc8ba] transition-colors cursor-pointer"
                >
                  <span className="truncate">{item[lang]}</span>
                  <span
                    className={`w-7 h-3.5 rounded-full relative transition-colors shrink-0 ${
                      checked ? 'bg-[#cfa24c]' : 'bg-[#253142]'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 w-2.5 h-2.5 rounded-full bg-[#0d1420] transition-transform ${
                        checked ? 'left-4' : 'left-0.5'
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
}
