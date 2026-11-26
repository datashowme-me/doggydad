import { Minus, Plus, RotateCcw } from 'lucide-react';
import React, { useEffect, useRef } from 'react';
import { GeneratedWorld, latLonToWorld, sampleTileLens } from '../engine/hexGrid';
import { CameraState } from '../engine/renderer';
import { Lang, LensId } from '../types';

interface MinimapProps {
  world: GeneratedWorld;
  camera: CameraState;
  viewportSize: { w: number; h: number };
  activeLens: LensId;
  lang: Lang;
  onPanTo: (worldX: number, worldY: number, zoom?: number) => void;
  onZoomStep: (delta: number) => void;
  onResetView: () => void;
}

const MINI_W = 196;
const MINI_H = 158;

const REGION_JUMPS: { zh: string; ja: string; en: string; lat: number; lon: number; zoom: number }[] = [
  { zh: '北海道', ja: '北海道', en: 'Hokkaido', lat: 43.1, lon: 142.3, zoom: 0.72 },
  { zh: '关东', ja: '関東', en: 'Kanto', lat: 35.8, lon: 139.6, zoom: 1.25 },
  { zh: '关西', ja: '関西', en: 'Kansai', lat: 34.8, lon: 135.6, zoom: 1.3 },
  { zh: '九州', ja: '九州', en: 'Kyushu', lat: 32.8, lon: 130.8, zoom: 1.05 },
  { zh: '冲绳', ja: '沖縄', en: 'Okinawa', lat: 26.4, lon: 127.8, zoom: 1.55 },
];

export function Minimap({
  world,
  camera,
  viewportSize,
  activeLens,
  lang,
  onPanTo,
  onZoomStep,
  onResetView,
}: MinimapProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const draggingRef = useRef(false);

  const worldW = world.bounds.maxX - world.bounds.minX;
  const worldH = world.bounds.maxY - world.bounds.minY;
  const scale = Math.min((MINI_W - 12) / worldW, (MINI_H - 12) / worldH);
  const offsetX = (MINI_W - worldW * scale) / 2;
  const offsetY = (MINI_H - worldH * scale) / 2;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = MINI_W * dpr;
    canvas.height = MINI_H * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.scale(dpr, dpr);
    ctx.fillStyle = '#081322';
    ctx.fillRect(0, 0, MINI_W, MINI_H);

    // Draw land tiles as crisp micro-dots
    for (const t of world.landTiles) {
      const mx = offsetX + (t.x - world.bounds.minX) * scale;
      const my = offsetY + (t.y - world.bounds.minY) * scale;
      if (activeLens === 'terrain') {
        ctx.fillStyle = t.city ? '#F2C14E' : t.elevation > 1200 ? '#9EA7B3' : '#587A50';
      } else {
        const s = sampleTileLens(t, activeLens);
        ctx.fillStyle = s ? s.color : '#4E6B50';
      }
      ctx.fillRect(mx - 1, my - 1, 2.2, 2.2);
    }

    // Draw viewport frame rectangle
    const viewW = (viewportSize.w / camera.zoom) * scale;
    const viewH = (viewportSize.h / camera.zoom) * scale;
    const cx = offsetX + (camera.x - world.bounds.minX) * scale;
    const cy = offsetY + (camera.y - world.bounds.minY) * scale;

    ctx.strokeStyle = '#F5C451';
    ctx.lineWidth = 1.25;
    ctx.strokeRect(cx - viewW / 2, cy - viewH / 2, viewW, viewH);
    ctx.fillStyle = 'rgba(245, 196, 81, 0.08)';
    ctx.fillRect(cx - viewW / 2, cy - viewH / 2, viewW, viewH);
  }, [world, camera, viewportSize, activeLens, scale, offsetX, offsetY]);

  const handlePointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const wx = world.bounds.minX + (mx - offsetX) / scale;
    const wy = world.bounds.minY + (my - offsetY) / scale;
    onPanTo(wx, wy);
  };

  return (
    <div className="fixed bottom-4 right-4 z-20 flex flex-col items-end gap-2">
      {/* Quick Region Jump Bar */}
      <div className="flex items-center gap-1 p-1 rounded-md bg-[#0d1420]/90 backdrop-blur-md border border-[#c9a86a]/22">
        {REGION_JUMPS.map((r) => (
          <button
            key={r.en}
            type="button"
            onClick={() => {
              const pt = latLonToWorld(r.lat, r.lon);
              onPanTo(pt.x, pt.y, r.zoom);
            }}
            className="px-2 py-1 rounded text-[11px] text-[#cfc8ba] hover:text-[#fff1ce] hover:bg-white/8 transition-colors cursor-pointer whitespace-nowrap"
          >
            {r[lang]}
          </button>
        ))}
      </div>

      {/* Minimap + Zoom controls */}
      <div className="flex items-end gap-2">
        <div className="flex flex-col gap-1 p-1 rounded-md bg-[#0d1420]/92 backdrop-blur-md border border-[#c9a86a]/25">
          <button
            type="button"
            onClick={() => onZoomStep(1.28)}
            aria-label="Zoom in"
            className="p-1.5 rounded hover:bg-white/8 text-[#dcd5c7] hover:text-[#f5dfb0] transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onZoomStep(1 / 1.28)}
            aria-label="Zoom out"
            className="p-1.5 rounded hover:bg-white/8 text-[#dcd5c7] hover:text-[#f5dfb0] transition-colors cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onResetView}
            aria-label="Reset camera view"
            title="Reset View (R)"
            className="p-1.5 rounded hover:bg-white/8 text-[#dcd5c7] hover:text-[#f5dfb0] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="hidden sm:block rounded-lg overflow-hidden border border-[#c9a86a]/30 bg-[#081322] shadow-2xl">
          <canvas
            ref={canvasRef}
            style={{ width: MINI_W, height: MINI_H }}
            className="block cursor-crosshair"
            onPointerDown={(e) => {
              draggingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              handlePointer(e);
            }}
            onPointerMove={(e) => {
              if (draggingRef.current) handlePointer(e);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
          />
        </div>
      </div>
    </div>
  );
}
