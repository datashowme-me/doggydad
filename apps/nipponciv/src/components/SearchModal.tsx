import { MapPin, Search, Sparkles, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CITIES, RESOURCES, WONDERS } from '../data/citiesAndWonders';
import { prefName } from '../data/i18n';
import { PREFECTURES } from '../data/prefectures';
import { Lang } from '../types';

export interface SearchTarget {
  id: string;
  kind: 'city' | 'prefecture' | 'wonder' | 'resource';
  title: string;
  subtitle: string;
  searchBlob: string;
  lat: number;
  lon: number;
  zoom: number;
}

interface SearchModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onSelectTarget: (target: SearchTarget) => void;
}

export function SearchModal({ open, lang, onClose, onSelectTarget }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items = useMemo<SearchTarget[]>(() => {
    const list: SearchTarget[] = [];

    for (const c of CITIES) {
      list.push({
        id: `city-${c.id}`,
        kind: 'city',
        title: lang === 'zh' ? c.nameZh : lang === 'ja' ? c.nameJa : c.nameEn,
        subtitle: `${c.nameJa} · ${c.nameEn} · ${lang === 'zh' ? c.specialtyZh : lang === 'ja' ? c.specialtyJa : c.specialtyEn}`,
        searchBlob: `${c.nameZh} ${c.nameJa} ${c.nameEn} ${c.specialtyZh} ${c.specialtyEn} ${c.notableOrgs.join(' ')}`.toLowerCase(),
        lat: c.lat,
        lon: c.lon,
        zoom: 1.55,
      });
    }

    for (const w of WONDERS) {
      list.push({
        id: `wonder-${w.id}`,
        kind: 'wonder',
        title: lang === 'zh' ? w.nameZh : lang === 'ja' ? w.nameJa : w.nameEn,
        subtitle: `${w.nameJa} · ${lang === 'zh' ? w.bonusZh : lang === 'ja' ? w.bonusJa : w.bonusEn}`,
        searchBlob: `${w.nameZh} ${w.nameJa} ${w.nameEn} ${w.descZh} ${w.descEn}`.toLowerCase(),
        lat: w.lat,
        lon: w.lon,
        zoom: 1.65,
      });
    }

    for (const p of PREFECTURES) {
      list.push({
        id: `pref-${p.id}`,
        kind: 'prefecture',
        title: prefName(p, lang),
        subtitle: `${p.nameJa} · ${p.nameEn} · GDP ¥${p.gdpTrillion.toFixed(1)}T`,
        searchBlob: `${p.nameZh} ${p.nameJa} ${p.nameEn} ${p.capitalZh} ${p.capitalEn} ${p.highlightsZh} ${p.highlightsEn}`.toLowerCase(),
        lat: p.lat,
        lon: p.lon,
        zoom: 1.25,
      });
    }

    for (const r of RESOURCES) {
      list.push({
        id: `res-${r.id}`,
        kind: 'resource',
        title: lang === 'zh' ? r.nameZh : lang === 'ja' ? r.nameJa : r.nameEn,
        subtitle: `${r.nameJa} · ${r.yieldBonus}`,
        searchBlob: `${r.nameZh} ${r.nameJa} ${r.nameEn} ${r.symbol}`.toLowerCase(),
        lat: r.lat,
        lon: r.lon,
        zoom: 1.55,
      });
    }

    return list;
  }, [lang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    return items.filter((item) => item.searchBlob.includes(q)).slice(0, 20);
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  if (!open) return null;

  const kindLabel = (k: SearchTarget['kind']) => {
    if (k === 'city') return lang === 'zh' ? '都市' : lang === 'ja' ? '都市' : 'City';
    if (k === 'wonder') return lang === 'zh' ? '奇观' : lang === 'ja' ? '遺産' : 'Wonder';
    if (k === 'prefecture') return lang === 'zh' ? '都道府县' : lang === 'ja' ? '都道府県' : 'Prefecture';
    return lang === 'zh' ? '资源' : lang === 'ja' ? '資源' : 'Resource';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-lg bg-[#0e1522] border border-[#c9a86a]/35 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[#c9a86a]/18">
          <Search className="w-4 h-4 text-[#dfb255] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIdx((prev) => Math.min(filtered.length - 1, prev + 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIdx((prev) => Math.max(0, prev - 1));
              } else if (e.key === 'Enter' && filtered[activeIdx]) {
                e.preventDefault();
                onSelectTarget(filtered[activeIdx]);
                onClose();
              } else if (e.key === 'Escape') {
                onClose();
              }
            }}
            placeholder={
              lang === 'zh'
                ? '搜索东京、京都、富士山、熊本台积电、北海道、47都道府县...'
                : lang === 'ja'
                  ? '東京、京都、富士山、熊本、47都道府県を検索...'
                  : 'Search Tokyo, Kyoto, Mt. Fuji, TSMC, Hokkaido, 47 prefectures...'
            }
            className="flex-1 bg-transparent text-sm text-[#f4ecdc] placeholder-[#7d776b] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1 rounded hover:bg-white/5 text-[#9c9487] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[52vh] overflow-y-auto civ-scroll py-1.5">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs text-[#8f887b]">
              {lang === 'zh' ? '未找到匹配地点或资源' : lang === 'ja' ? '該当する項目がありません' : 'No matching locations found'}
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    onSelectTarget(item);
                    onClose();
                  }}
                  className={`w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                    active ? 'bg-[#c9a04d]/18' : 'hover:bg-white/4'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {item.kind === 'wonder' ? (
                      <Sparkles className="w-4 h-4 text-[#f0c45d] shrink-0" />
                    ) : (
                      <MapPin className="w-4 h-4 text-[#8ea5bd] shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[#f5ecd9] truncate">{item.title}</div>
                      <div className="text-[11px] text-[#9b9384] truncate">{item.subtitle}</div>
                    </div>
                  </div>
                  <span className="text-[11px] text-[#b8ae9c] shrink-0">{kindLabel(item.kind)}</span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-[#c9a86a]/15 bg-[#0a1019] flex items-center justify-between text-[11px] text-[#847d70]">
          <span>↑↓ {lang === 'zh' ? '选择' : lang === 'ja' ? '移動' : 'Navigate'} · Enter {lang === 'zh' ? '飞往地点' : lang === 'ja' ? 'ジャンプ' : 'Fly to tile'}</span>
          <span>Esc {lang === 'zh' ? '关闭' : lang === 'ja' ? '閉じる' : 'Close'}</span>
        </div>
      </div>
    </div>
  );
}
