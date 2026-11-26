import { ArrowLeft, BookOpen, Search, Volume2, VolumeX } from 'lucide-react';
import { PREFECTURES } from '../data/prefectures';
import { WONDERS } from '../data/citiesAndWonders';
import { Lang } from '../types';

interface TopBarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onOpenSearch: () => void;
  onOpenAlmanac: (initialSort?: 'gdpTrillion' | 'popThousands' | 'mfgTrillion' | 'scienceIndex' | 'cultureIndex') => void;
  muted: boolean;
  onToggleMute: () => void;
}

const TOTAL_GDP = PREFECTURES.reduce((s, p) => s + p.gdpTrillion, 0);
const TOTAL_POP_M = PREFECTURES.reduce((s, p) => s + p.popThousands, 0) / 1000;
const TOTAL_MFG = PREFECTURES.reduce((s, p) => s + p.mfgTrillion, 0);
const AVG_SCI = Math.round(PREFECTURES.reduce((s, p) => s + p.scienceIndex, 0) / PREFECTURES.length);

export function TopBar({
  lang,
  onChangeLang,
  onOpenSearch,
  onOpenAlmanac,
  muted,
  onToggleMute,
}: TopBarProps) {
  const langOptions: { id: Lang; label: string }[] = [
    { id: 'zh', label: '中文' },
    { id: 'en', label: 'EN' },
    { id: 'ja', label: '日本語' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-30 h-13 px-4 md:px-6 flex items-center justify-between gap-4 md:gap-8 bg-[#0c121c]/92 backdrop-blur-md border-b border-[#c9a86a]/20">
      {/* Zone 1: Back link & Single-line Brand Wordmark */}
      <div className="flex items-center gap-3 shrink-0">
        <a
          href="/games/"
          title={lang === 'zh' ? '返回游戏大厅' : lang === 'ja' ? 'ゲーム一覧に戻る' : 'Back to Games'}
          className="flex items-center gap-1 px-2 py-1 rounded-md bg-[#162030]/80 hover:bg-[#1e2c40] border border-[#c9a86a]/20 text-[11px] text-[#c7c0b2] hover:text-[#f2dfb6] transition-colors whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#d9b25f]" />
          <span className="hidden sm:inline">
            {lang === 'zh' ? '游戏大厅' : lang === 'ja' ? '戻る' : 'Games'}
          </span>
        </a>
        <span className="font-display text-base md:text-lg font-bold tracking-[0.14em] text-[#f2dfb6] whitespace-nowrap">
          NIPPONCIV
        </span>
      </div>

      {/* Zone 2: National Civilization Yield Ledger (clean unboxed tabular telemetry) */}
      <nav
        aria-label="National yields"
        className="hidden lg:flex items-center gap-6 text-xs text-[#c7c0b2] overflow-hidden"
      >
        <button
          type="button"
          onClick={() => onOpenAlmanac('gdpTrillion')}
          className="flex items-center gap-1.5 hover:text-[#fff3d1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          title={lang === 'zh' ? '查看 GDP 排行' : lang === 'ja' ? 'GDPランキング' : 'Open GDP Rankings'}
        >
          <span className="text-[#e8ba54] font-semibold">
            {lang === 'zh' ? '金币 GDP' : lang === 'ja' ? 'GDP' : 'Gold (GDP)'}
          </span>
          <span className="font-mono-tabular text-[#f5efe2] font-medium">
            ¥{TOTAL_GDP.toFixed(0)}T
          </span>
        </button>

        <span className="text-[#c9a86a]/30" aria-hidden="true">·</span>

        <button
          type="button"
          onClick={() => onOpenAlmanac('popThousands')}
          className="flex items-center gap-1.5 hover:text-[#fff3d1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="text-[#87c76e] font-semibold">
            {lang === 'zh' ? '人口' : lang === 'ja' ? '人口' : 'Population'}
          </span>
          <span className="font-mono-tabular text-[#f5efe2] font-medium">
            {TOTAL_POP_M.toFixed(1)}M
          </span>
        </button>

        <span className="text-[#c9a86a]/30" aria-hidden="true">·</span>

        <button
          type="button"
          onClick={() => onOpenAlmanac('mfgTrillion')}
          className="flex items-center gap-1.5 hover:text-[#fff3d1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="text-[#e08246] font-semibold">
            {lang === 'zh' ? '工业产出' : lang === 'ja' ? '製造出荷' : 'Production'}
          </span>
          <span className="font-mono-tabular text-[#f5efe2] font-medium">
            ¥{TOTAL_MFG.toFixed(0)}T
          </span>
        </button>

        <span className="text-[#c9a86a]/30" aria-hidden="true">·</span>

        <button
          type="button"
          onClick={() => onOpenAlmanac('scienceIndex')}
          className="flex items-center gap-1.5 hover:text-[#fff3d1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="text-[#59c1eb] font-semibold">
            {lang === 'zh' ? '科研指数' : lang === 'ja' ? '科学指数' : 'Science'}
          </span>
          <span className="font-mono-tabular text-[#f5efe2] font-medium">{AVG_SCI}</span>
        </button>

        <span className="text-[#c9a86a]/30" aria-hidden="true">·</span>

        <button
          type="button"
          onClick={() => onOpenAlmanac('cultureIndex')}
          className="flex items-center gap-1.5 hover:text-[#fff3d1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="text-[#da7bc9] font-semibold">
            {lang === 'zh' ? '奇观' : lang === 'ja' ? '遺産' : 'Wonders'}
          </span>
          <span className="font-mono-tabular text-[#f5efe2] font-medium">
            {WONDERS.length} / 47
          </span>
        </button>
      </nav>

      {/* Zone 3: Primary Actions (Search, Almanac, Segmented Language, Audio) */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#162030] hover:bg-[#1e2c40] border border-[#c9a86a]/25 text-xs text-[#e6dfd1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Search className="w-3.5 h-3.5 text-[#d9b25f]" />
          <span className="hidden sm:inline">
            {lang === 'zh' ? '搜索城市/都道府县' : lang === 'ja' ? '都市・県を検索' : 'Search Japan'}
          </span>
          <kbd className="hidden md:inline font-mono-tabular text-[10px] text-[#9b9487] ml-1">
            Ctrl+K
          </kbd>
        </button>

        <button
          type="button"
          onClick={() => onOpenAlmanac()}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#b88937]/20 hover:bg-[#b88937]/32 border border-[#d4a853]/45 text-xs font-medium text-[#f5dfb0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#eab956]" />
          <span>{lang === 'zh' ? '文明年鉴' : lang === 'ja' ? '年鑑' : 'Almanac'}</span>
        </button>

        <div
          role="group"
          aria-label="Language"
          className="flex items-center p-0.5 rounded-md bg-[#131c2b] border border-[#c9a86a]/22 shrink-0"
        >
          {langOptions.map((opt) => {
            const active = lang === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeLang(opt.id)}
                className={`px-2 py-1 rounded text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#c9a04d]/30 text-[#fff2cf]'
                    : 'text-[#9e9688] hover:text-[#e6dfd1]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Unmute audio' : 'Mute audio'}
          className="p-1.5 rounded-md bg-[#162030] hover:bg-[#1e2c40] border border-[#c9a86a]/20 text-[#c9c2b4] hover:text-[#f2dfb6] transition-colors shrink-0 cursor-pointer"
        >
          {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      </div>
    </header>
  );
}
