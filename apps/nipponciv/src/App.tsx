/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlmanacModal, AlmanacSortKey } from './components/AlmanacModal';
import { InspectorPanel } from './components/InspectorPanel';
import { LensPanel } from './components/LensPanel';
import { Minimap } from './components/Minimap';
import { SearchModal, SearchTarget } from './components/SearchModal';
import { TopBar } from './components/TopBar';
import { WONDERS } from './data/citiesAndWonders';
import { LENSES, TERRAIN_NAMES, pickLang, prefName } from './data/i18n';
import { PREFECTURE_MAP } from './data/prefectures';
import {
  generateJapanHexWorld,
  latLonToWorld,
  sampleTileLens,
  worldToAxial,
} from './engine/hexGrid';
import { CameraState, renderJapanMap } from './engine/renderer';
import { playLensSwitch, playTileClick } from './engine/sound';
import { HexTile, Lang, LensId, MapLayers } from './types';

function getInitialCamera(): CameraState {
  // Frame Honshu, Kyushu, Shikoku, and Hokkaido cleanly across the viewport
  const center = latLonToWorld(36.8, 137.4);
  return { x: center.x, y: center.y, zoom: 0.62 };
}

function getInitialLang(): Lang {
  if (typeof window !== 'undefined') {
    const param = new URLSearchParams(window.location.search).get('lang')?.toLowerCase();
    if (param === 'en' || param === 'ja' || param === 'zh') return param;
  }
  return 'zh';
}

export default function App() {
  // Generate the full Japanese archipelago hex world once deterministically
  const world = useMemo(() => generateJapanHexWorld(), []);

  const [lang, setLang] = useState<Lang>(getInitialLang);

  useEffect(() => {
    document.title =
      lang === 'en'
        ? 'NIPPONCIV — Japan as a Civilization Hex Strategy Map'
        : lang === 'ja'
          ? 'NIPPONCIV · 日本文明 — 実データ駆動の六角形文明マップ'
          : 'NIPPONCIV · 日本文明 — 真实数据驱动的六边形文明地图';
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState({}, '', url.toString());
  }, [lang]);
  const [activeLens, setActiveLens] = useState<LensId>('terrain');
  const [layers, setLayers] = useState<MapLayers>({
    yields: false,
    shinkansen: true,
    borders: true,
    cities: true,
    wonders: true,
    powerDivider: false,
  });

  const [lensCollapsed, setLensCollapsed] = useState(false);
  const [muted, setMuted] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [almanacState, setAlmanacState] = useState<{
    open: boolean;
    sort: AlmanacSortKey;
    highlightPrefId: string | null;
  }>({ open: false, sort: 'gdpTrillion', highlightPrefId: null });

  // Select Tokyo by default so user immediately sees rich Civ + real-world telemetry
  const initialTokyoKey = useMemo(() => {
    const tokyoTile = world.landTiles.find((t) => t.city?.isCapital);
    return tokyoTile ? tokyoTile.key : null;
  }, [world]);

  const [selectedKey, setSelectedKey] = useState<string | null>(initialTokyoKey);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [hoverPos, setHoverPos] = useState<{ x: number; y: number } | null>(null);
  const [wonderIdx, setWonderIdx] = useState(0);

  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));

  const [camera, setCamera] = useState<CameraState>(getInitialCamera);
  const cameraRef = useRef<CameraState>(camera);
  const targetCamRef = useRef<CameraState | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Sync ref with state
  cameraRef.current = camera;

  // Drag state
  const dragRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    camStartX: number;
    camStartY: number;
  }>({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    camStartX: 0,
    camStartY: 0,
  });

  const keysHeldRef = useRef<Set<string>>(new Set());
  const reducedMotionRef = useRef(
    typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  );

  const flyToWorld = useCallback((wx: number, wy: number, zoom?: number) => {
    targetCamRef.current = {
      x: wx,
      y: wy,
      zoom: zoom ?? Math.max(cameraRef.current.zoom, 1.15),
    };
  }, []);

  const flyToLatLon = useCallback(
    (lat: number, lon: number, zoom = 1.35) => {
      const pt = latLonToWorld(lat, lon);
      flyToWorld(pt.x, pt.y, zoom);
      const { q, r } = worldToAxial(pt.x, pt.y);
      const exact = world.tileMap.get(`${q},${r}`);
      if (exact && exact.isLand) {
        setSelectedKey(exact.key);
      } else {
        // Pick nearest land hex
        let best: HexTile | null = null;
        let bestD = Infinity;
        for (const t of world.landTiles) {
          const d = (t.x - pt.x) ** 2 + (t.y - pt.y) ** 2;
          if (d < bestD) {
            bestD = d;
            best = t;
          }
        }
        if (best) setSelectedKey(best.key);
      }
      playTileClick(muted, true);
    },
    [flyToWorld, muted, world],
  );

  const handleSelectLens = useCallback(
    (lens: LensId) => {
      setActiveLens(lens);
      playLensSwitch(muted);
    },
    [muted],
  );

  const handleToggleLayer = useCallback((key: keyof MapLayers) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const handleZoomStep = useCallback((factor: number) => {
    targetCamRef.current = null;
    setCamera((prev) => ({
      ...prev,
      zoom: Math.max(0.36, Math.min(3.4, prev.zoom * factor)),
    }));
  }, []);

  const handleResetView = useCallback(() => {
    targetCamRef.current = getInitialCamera();
  }, []);

  const handleJumpNextWonder = useCallback(() => {
    const nextIdx = (wonderIdx + 1) % WONDERS.length;
    setWonderIdx(nextIdx);
    const w = WONDERS[nextIdx];
    flyToLatLon(w.lat, w.lon, 1.6);
  }, [flyToLatLon, wonderIdx]);

  // Window resize listener
  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Global keyboard shortcuts (Ctrl+K, 1-9 lenses, R reset, WASD/Arrows pan, Esc)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setAlmanacState((prev) => ({ ...prev, open: false }));
        return;
      }

      // Ignore shortcuts while typing in search input
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const lower = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(lower)) {
        keysHeldRef.current.add(lower);
        targetCamRef.current = null;
      } else if (lower === 'r') {
        handleResetView();
      } else if (e.key >= '1' && e.key <= '9') {
        const idx = Number(e.key) - 1;
        if (LENSES[idx]) {
          handleSelectLens(LENSES[idx].id);
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysHeldRef.current.delete(e.key.toLowerCase());
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [handleResetView, handleSelectLens]);

  // Main Canvas Animation & Smooth Camera Loop
  useEffect(() => {
    let rafId = 0;

    const frame = (nowMs: number) => {
      let camChanged = false;
      let cam = cameraRef.current;

      // 1. Smooth fly-to interpolation
      if (targetCamRef.current) {
        const t = targetCamRef.current;
        const alpha = reducedMotionRef.current ? 1 : 0.14;
        const nx = cam.x + (t.x - cam.x) * alpha;
        const ny = cam.y + (t.y - cam.y) * alpha;
        const nz = cam.zoom + (t.zoom - cam.zoom) * alpha;

        if (
          Math.abs(t.x - nx) < 0.4 &&
          Math.abs(t.y - ny) < 0.4 &&
          Math.abs(t.zoom - nz) < 0.004
        ) {
          cam = { x: t.x, y: t.y, zoom: t.zoom };
          targetCamRef.current = null;
        } else {
          cam = { x: nx, y: ny, zoom: nz };
        }
        camChanged = true;
      }

      // 2. Smooth WASD / Arrow keyboard panning
      if (keysHeldRef.current.size > 0) {
        const speed = 10 / cam.zoom;
        let dx = 0;
        let dy = 0;
        if (keysHeldRef.current.has('w') || keysHeldRef.current.has('arrowup')) dy -= speed;
        if (keysHeldRef.current.has('s') || keysHeldRef.current.has('arrowdown')) dy += speed;
        if (keysHeldRef.current.has('a') || keysHeldRef.current.has('arrowleft')) dx -= speed;
        if (keysHeldRef.current.has('d') || keysHeldRef.current.has('arrowright')) dx += speed;
        if (dx !== 0 || dy !== 0) {
          cam = {
            ...cam,
            x: Math.max(world.bounds.minX - 200, Math.min(world.bounds.maxX + 200, cam.x + dx)),
            y: Math.max(world.bounds.minY - 200, Math.min(world.bounds.maxY + 200, cam.y + dy)),
          };
          camChanged = true;
        }
      }

      if (camChanged) {
        cameraRef.current = cam;
        setCamera(cam);
      }

      // 3. Draw Canvas
      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = window.devicePixelRatio || 1;
        const targetW = Math.floor(viewport.w * dpr);
        const targetH = Math.floor(viewport.h * dpr);
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          renderJapanMap(
            ctx,
            viewport.w,
            viewport.h,
            world,
            cameraRef.current,
            activeLens,
            layers,
            hoveredKey,
            selectedKey,
            lang,
            nowMs / 1000,
            reducedMotionRef.current,
          );
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [world, viewport, activeLens, layers, hoveredKey, selectedKey, lang]);

  // Screen pixel -> World coordinates helper
  const screenToWorld = useCallback(
    (clientX: number, clientY: number) => {
      const cam = cameraRef.current;
      const wx = (clientX - viewport.w / 2) / cam.zoom + cam.x;
      const wy = (clientY - viewport.h / 2) / cam.zoom + cam.y;
      return { wx, wy };
    },
    [viewport],
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0) return;
    targetCamRef.current = null;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      camStartX: cameraRef.current.x,
      camStartY: cameraRef.current.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (dragRef.current.active) {
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      if (Math.hypot(dx, dy) > 4) {
        dragRef.current.moved = true;
      }
      const zoom = cameraRef.current.zoom;
      const nx = Math.max(
        world.bounds.minX - 240,
        Math.min(world.bounds.maxX + 240, dragRef.current.camStartX - dx / zoom),
      );
      const ny = Math.max(
        world.bounds.minY - 240,
        Math.min(world.bounds.maxY + 240, dragRef.current.camStartY - dy / zoom),
      );
      const nextCam = { x: nx, y: ny, zoom };
      cameraRef.current = nextCam;
      setCamera(nextCam);
      setHoverPos(null);
      return;
    }

    const { wx, wy } = screenToWorld(e.clientX, e.clientY);
    const { q, r } = worldToAxial(wx, wy);
    const key = `${q},${r}`;
    const tile = world.tileMap.get(key);
    if (tile && tile.isLand) {
      setHoveredKey(key);
      setHoverPos({ x: e.clientX, y: e.clientY });
    } else {
      setHoveredKey(null);
      setHoverPos(null);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const wasMoved = dragRef.current.moved;
    dragRef.current.active = false;
    if (!wasMoved) {
      const { wx, wy } = screenToWorld(e.clientX, e.clientY);
      const { q, r } = worldToAxial(wx, wy);
      const tile = world.tileMap.get(`${q},${r}`);
      if (tile) {
        setSelectedKey(tile.key);
        playTileClick(muted, Boolean(tile.city || tile.wonder));
      }
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    targetCamRef.current = null;
    const cam = cameraRef.current;
    const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
    const nextZoom = Math.max(0.36, Math.min(3.4, cam.zoom * factor));
    // Zoom anchored around cursor position
    const wxBefore = (e.clientX - viewport.w / 2) / cam.zoom + cam.x;
    const wyBefore = (e.clientY - viewport.h / 2) / cam.zoom + cam.y;
    const nx = wxBefore - (e.clientX - viewport.w / 2) / nextZoom;
    const ny = wyBefore - (e.clientY - viewport.h / 2) / nextZoom;
    const nextCam = { x: nx, y: ny, zoom: nextZoom };
    cameraRef.current = nextCam;
    setCamera(nextCam);
  };

  const selectedTile = selectedKey ? world.tileMap.get(selectedKey) ?? null : null;
  const hoveredTile = hoveredKey ? world.tileMap.get(hoveredKey) ?? null : null;
  const hoveredPref =
    hoveredTile?.prefectureId ? PREFECTURE_MAP[hoveredTile.prefectureId] : null;
  const hoveredLensSample = hoveredTile ? sampleTileLens(hoveredTile, activeLens, lang) : null;

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#091524] select-none">
      {/* Main Full-Viewport Interactive Hex Canvas */}
      <canvas
        ref={canvasRef}
        style={{ width: viewport.w, height: viewport.h }}
        className="block cursor-grab active:cursor-grabbing touch-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => {
          dragRef.current.active = false;
          setHoveredKey(null);
          setHoverPos(null);
        }}
        onWheel={handleWheel}
      />

      {/* Top Civilization Empire Telemetry Bar */}
      <TopBar
        lang={lang}
        onChangeLang={setLang}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAlmanac={(initialSort) =>
          setAlmanacState({
            open: true,
            sort: initialSort ?? 'gdpTrillion',
            highlightPrefId: selectedTile?.prefectureId ?? null,
          })
        }
        muted={muted}
        onToggleMute={() => setMuted((m) => !m)}
      />

      {/* Left Floating Lens & Layer Dock */}
      <LensPanel
        activeLens={activeLens}
        onSelectLens={handleSelectLens}
        layers={layers}
        onToggleLayer={handleToggleLayer}
        collapsed={lensCollapsed}
        onToggleCollapse={() => setLensCollapsed((c) => !c)}
        lang={lang}
      />

      {/* Right Contextual Hex / City / Prefecture Inspector */}
      <InspectorPanel
        tile={selectedTile}
        lang={lang}
        onClose={() => setSelectedKey(null)}
        onOpenAlmanacForPref={(prefId) =>
          setAlmanacState({ open: true, sort: 'gdpTrillion', highlightPrefId: prefId })
        }
        onJumpNextWonder={handleJumpNextWonder}
      />

      {/* Bottom-Right Interactive Minimap & Region Quick-Jumps */}
      <Minimap
        world={world}
        camera={camera}
        viewportSize={viewport}
        activeLens={activeLens}
        lang={lang}
        onPanTo={(wx, wy, z) => {
          if (z !== undefined) {
            flyToWorld(wx, wy, z);
          } else {
            targetCamRef.current = null;
            const nextCam = { ...cameraRef.current, x: wx, y: wy };
            cameraRef.current = nextCam;
            setCamera(nextCam);
          }
        }}
        onZoomStep={handleZoomStep}
        onResetView={handleResetView}
      />

      {/* Lightweight Cursor Hover Tooltip */}
      {hoveredTile && hoverPos && !searchOpen && !almanacState.open && (
        <div
          className="fixed z-40 pointer-events-none px-2.5 py-1.5 rounded bg-[#0c1320]/94 border border-[#c9a86a]/35 shadow-xl text-xs"
          style={{
            left: Math.min(viewport.w - 220, hoverPos.x + 14),
            top: Math.min(viewport.h - 90, hoverPos.y + 14),
          }}
        >
          <div className="font-semibold text-[#f5e3be] flex items-center gap-1.5 whitespace-nowrap">
            <span>
              {hoveredTile.city
                ? lang === 'zh'
                  ? hoveredTile.city.nameZh
                  : lang === 'ja'
                    ? hoveredTile.city.nameJa
                    : hoveredTile.city.nameEn
                : hoveredPref
                  ? prefName(hoveredPref, lang)
                  : ''}
            </span>
            {hoveredTile.city && hoveredPref && (
              <span className="text-[10px] font-normal text-[#a1998a]">
                {prefName(hoveredPref, lang)}
              </span>
            )}
          </div>
          <div className="text-[11px] text-[#b4ab9c] flex items-center gap-1.5 whitespace-nowrap">
            <span>{pickLang(TERRAIN_NAMES[hoveredTile.terrain], lang)}</span>
            {hoveredLensSample && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular text-[#edd080]">
                  {hoveredLensSample.formatted}
                </span>
              </>
            )}
          </div>
          {(hoveredTile.wonder || hoveredTile.resource) && (
            <div className="text-[10px] text-[#d9b25f] mt-0.5 whitespace-nowrap">
              {hoveredTile.wonder
                ? lang === 'zh'
                  ? hoveredTile.wonder.nameZh
                  : lang === 'ja'
                    ? hoveredTile.wonder.nameJa
                    : hoveredTile.wonder.nameEn
                : hoveredTile.resource
                  ? lang === 'zh'
                    ? hoveredTile.resource.nameZh
                    : lang === 'ja'
                      ? hoveredTile.resource.nameJa
                      : hoveredTile.resource.nameEn
                  : ''}
            </div>
          )}
        </div>
      )}

      {/* Ctrl+K Search Command Palette */}
      <SearchModal
        open={searchOpen}
        lang={lang}
        onClose={() => setSearchOpen(false)}
        onSelectTarget={(target: SearchTarget) => {
          flyToLatLon(target.lat, target.lon, target.zoom);
        }}
      />

      {/* Civilization Almanac & 47-Prefecture Ranking Ledger */}
      <AlmanacModal
        open={almanacState.open}
        lang={lang}
        initialSort={almanacState.sort}
        highlightPrefId={almanacState.highlightPrefId}
        onClose={() => setAlmanacState((prev) => ({ ...prev, open: false }))}
        onFlyToLatLon={flyToLatLon}
      />
    </div>
  );
}
