import { DISTRICT_NAMES } from '../data/i18n';
import { CITIES, SHINKANSEN_LINES } from '../data/citiesAndWonders';
import { MAJOR_RIVERS, POWER_DIVIDER_LINE } from '../data/geography';
import { HexTile, Lang, LensId, MapLayers, TerrainType } from '../types';
import { GeneratedWorld, HEX_SIZE, latLonToWorld, sampleTileLens } from './hexGrid';

export interface CameraState {
  x: number;
  y: number;
  zoom: number;
}

const TERRAIN_FILL: Record<TerrainType, string> = {
  deep_ocean: '#0B1B2F',
  coast: '#163956',
  lake: '#1D567D',
  plains: '#678750',
  grassland: '#7EA153',
  forest: '#335E45',
  hills: '#8F8156',
  mountain: '#6B727E',
  volcano: '#5D565C',
  tundra: '#7E8F85',
  urban: '#A8824C',
};

const HEX_CORNERS: { dx: number; dy: number }[] = Array.from({ length: 6 }, (_, i) => {
  const angle = (Math.PI / 180) * (60 * i - 30);
  return { dx: Math.cos(angle) * HEX_SIZE, dy: Math.sin(angle) * HEX_SIZE };
});

function traceHex(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale = 1) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const px = cx + HEX_CORNERS[i].dx * scale;
    const py = cy + HEX_CORNERS[i].dy * scale;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

export function renderJapanMap(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  world: GeneratedWorld,
  camera: CameraState,
  activeLens: LensId,
  layers: MapLayers,
  hoveredKey: string | null,
  selectedKey: string | null,
  lang: Lang,
  timeSec: number,
  reducedMotion: boolean,
) {
  // 1. Deep Ocean Cartographic Background
  const bgGrad = ctx.createRadialGradient(
    width * 0.5,
    height * 0.45,
    width * 0.1,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.85,
  );
  bgGrad.addColorStop(0, '#0F243D');
  bgGrad.addColorStop(0.65, '#0A1829');
  bgGrad.addColorStop(1, '#06101C');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.scale(camera.zoom, camera.zoom);
  ctx.translate(-camera.x, -camera.y);

  // Viewport culling bounds in world coordinates
  const halfW = width / (2 * camera.zoom) + HEX_SIZE * 3;
  const halfH = height / (2 * camera.zoom) + HEX_SIZE * 3;
  const minX = camera.x - halfW;
  const maxX = camera.x + halfW;
  const minY = camera.y - halfH;
  const maxY = camera.y + halfH;

  // 2. Subtle Ocean Latitude / Longitude Cartographic Gridlines
  ctx.save();
  ctx.strokeStyle = 'rgba(130, 175, 215, 0.06)';
  ctx.lineWidth = 1 / camera.zoom;
  for (let lat = 26; lat <= 46; lat += 2) {
    const a = latLonToWorld(lat, 124);
    const b = latLonToWorld(lat, 148);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
  for (let lon = 126; lon <= 146; lon += 2) {
    const a = latLonToWorld(24, lon);
    const b = latLonToWorld(47, lon);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
  ctx.restore();

  // Collect visible tiles
  const visibleLand: HexTile[] = [];

  // 3. Draw Ocean / Coastal Hexes + Land Base Hexes
  for (const tile of world.tiles) {
    if (tile.x < minX || tile.x > maxX || tile.y < minY || tile.y > maxY) continue;

    if (!tile.isLand) {
      if (tile.terrain === 'coast' || tile.terrain === 'lake') {
        traceHex(ctx, tile.x, tile.y, 1.02);
        ctx.fillStyle = tile.terrain === 'lake' ? '#256B96' : 'rgba(26, 75, 110, 0.55)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(115, 185, 225, 0.09)';
        ctx.lineWidth = 0.7;
        ctx.stroke();
      } else if (camera.zoom > 0.72) {
        // Subtle hex grid lines on deep ocean when zoomed in
        traceHex(ctx, tile.x, tile.y, 1.0);
        ctx.strokeStyle = 'rgba(100, 150, 195, 0.045)';
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
      continue;
    }

    visibleLand.push(tile);

    // Base fill: Terrain or Data Lens choropleth
    traceHex(ctx, tile.x, tile.y, 1.015);
    if (activeLens === 'terrain') {
      ctx.fillStyle = TERRAIN_FILL[tile.terrain];
    } else {
      const sample = sampleTileLens(tile, activeLens);
      ctx.fillStyle = sample ? sample.color : '#223042';
    }
    ctx.fill();

    // Subtle Civ-style top-left sunlit bevel & hex mesh hairline
    ctx.strokeStyle =
      activeLens === 'terrain' ? 'rgba(12, 18, 22, 0.24)' : 'rgba(8, 12, 18, 0.34)';
    ctx.lineWidth = 0.85;
    ctx.stroke();

    // Terrain detail micro-illustrations (full vivid in Terrain lens, subtle relief ghost in Data Lenses)
    const detailAlpha = activeLens === 'terrain' ? 1 : 0.24;
    if (camera.zoom > 0.42) {
      drawTerrainDetail(ctx, tile, detailAlpha);
    }
  }

  // 4. Draw Major Rivers
  ctx.save();
  ctx.strokeStyle = activeLens === 'terrain' ? 'rgba(72, 168, 224, 0.78)' : 'rgba(72, 168, 224, 0.32)';
  ctx.lineWidth = 2.1;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const riv of MAJOR_RIVERS) {
    ctx.beginPath();
    riv.points.forEach(([lat, lon], idx) => {
      const pt = latLonToWorld(lat, lon);
      if (idx === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.stroke();
  }
  ctx.restore();

  // 5. Prefecture Borders along shared hex edges
  if (layers.borders) {
    ctx.save();
    ctx.strokeStyle =
      activeLens === 'terrain' ? 'rgba(242, 225, 185, 0.42)' : 'rgba(255, 250, 235, 0.35)';
    ctx.lineWidth = Math.max(1.0, 1.35 / Math.sqrt(camera.zoom));
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (const tile of visibleLand) {
      if (tile.borderEdges.length === 0) continue;
      for (const edge of tile.borderEdges) {
        // Pointy-top hex edge `edge` connects corner `(edge + 5) % 6` and `edge`
        // Let's map HEX_DIRS index to exact corner pairs:
        // dir 0 (+1,0 right) -> corners 0 & 1
        // dir 1 (0,+1 bottom-right) -> corners 1 & 2
        // dir 2 (-1,+1 bottom-left) -> corners 2 & 3
        // dir 3 (-1,0 left) -> corners 3 & 4
        // dir 4 (0,-1 top-left) -> corners 4 & 5
        // dir 5 (+1,-1 top-right) -> corners 5 & 0
        const c1 = HEX_CORNERS[edge];
        const c2 = HEX_CORNERS[(edge + 1) % 6];
        ctx.moveTo(tile.x + c1.dx, tile.y + c1.dy);
        ctx.lineTo(tile.x + c2.dx, tile.y + c2.dy);
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  // 6. 50Hz / 60Hz Japan Power Grid Frequency Divider Line (visible in Power lens or when toggled)
  if (layers.powerDivider || activeLens === 'power') {
    ctx.save();
    ctx.setLineDash([8, 6]);
    ctx.strokeStyle = '#FFD166';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    POWER_DIVIDER_LINE.forEach(([lat, lon], idx) => {
      const pt = latLonToWorld(lat, lon);
      if (idx === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.stroke();
    ctx.setLineDash([]);

    // Label 50Hz East / 60Hz West
    const labelPt = latLonToWorld(35.85, 138.28);
    ctx.font = '600 11px "IBM Plex Mono", "Noto Sans SC", monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#7CE8D8';
    ctx.fillText(
      lang === 'zh' ? '50Hz 东日本 →' : lang === 'ja' ? '50Hz 東日本 →' : '50Hz EAST →',
      labelPt.x + 14,
      labelPt.y - 6,
    );
    ctx.textAlign = 'right';
    ctx.fillStyle = '#FFD166';
    ctx.fillText(
      lang === 'zh' ? '← 60Hz 西日本' : lang === 'ja' ? '← 60Hz 西日本' : '← 60Hz WEST',
      labelPt.x - 14,
      labelPt.y + 12,
    );
    ctx.restore();
  }

  // 7. Shinkansen High-Speed Rail Corridors
  if (layers.shinkansen) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const line of SHINKANSEN_LINES) {
      const pts = line.points.map(([lat, lon]) => latLonToWorld(lat, lon));
      // Subtle dark casing for crisp legibility over all lenses
      ctx.strokeStyle = 'rgba(10, 14, 22, 0.72)';
      ctx.lineWidth = 4.2 / Math.pow(camera.zoom, 0.35);
      ctx.beginPath();
      pts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.stroke();

      // Luminous golden/line rail stroke
      ctx.strokeStyle = line.color;
      ctx.lineWidth = 2.0 / Math.pow(camera.zoom, 0.35);
      ctx.beginPath();
      pts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.stroke();

      // Animated subtle Shinkansen train light pulse along line
      if (!reducedMotion && camera.zoom >= 0.55) {
        const segCount = pts.length - 1;
        const progress = (timeSec * 0.18 + line.id.length * 0.21) % 1;
        const f = progress * segCount;
        const idx = Math.min(segCount - 1, Math.floor(f));
        const localT = f - idx;
        const tx = pts[idx].x + (pts[idx + 1].x - pts[idx].x) * localT;
        const ty = pts[idx].y + (pts[idx + 1].y - pts[idx].y) * localT;

        ctx.fillStyle = '#FFFDF5';
        ctx.beginPath();
        ctx.arc(tx, ty, 2.6 / Math.pow(camera.zoom, 0.3), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // 8. Tile Yield Pips (when toggled on and zoomed in enough to read cleanly)
  if (layers.yields && camera.zoom >= 0.85) {
    for (const tile of visibleLand) {
      if (tile.city || tile.wonder) continue;
      drawTileYieldPips(ctx, tile);
    }
  }

  // 9. Resource & Wonder Medallions
  if (layers.wonders) {
    for (const tile of visibleLand) {
      if (tile.wonder) {
        drawWonderMedallion(ctx, tile, camera.zoom, lang);
      } else if (tile.resource && camera.zoom >= 0.58) {
        drawResourceMedallion(ctx, tile, camera.zoom);
      }
    }
  }

  // 10. Hover & Selected Hex Highlight Rings
  if (hoveredKey && hoveredKey !== selectedKey) {
    const hTile = world.tileMap.get(hoveredKey);
    if (hTile) {
      traceHex(ctx, hTile.x, hTile.y, 1.0);
      ctx.fillStyle = 'rgba(255, 244, 210, 0.14)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(245, 218, 145, 0.85)';
      ctx.lineWidth = 2 / Math.sqrt(camera.zoom);
      ctx.stroke();
    }
  }

  if (selectedKey) {
    const sTile = world.tileMap.get(selectedKey);
    if (sTile) {
      traceHex(ctx, sTile.x, sTile.y, 1.04);
      ctx.strokeStyle = '#F5C451';
      ctx.lineWidth = 3.1 / Math.sqrt(camera.zoom);
      ctx.stroke();

      traceHex(ctx, sTile.x, sTile.y, 0.88);
      ctx.strokeStyle = 'rgba(255, 248, 220, 0.65)';
      ctx.lineWidth = 1.1 / Math.sqrt(camera.zoom);
      ctx.stroke();
    }
  }

  // 11. Sea & Ocean Cartographic Labels (subtle antique brass italic text)
  drawOceanLabels(ctx, camera.zoom, lang);

  // 12. Civilization-Style City Banners (drawn last on top for total clarity)
  if (layers.cities) {
    drawCityBanners(ctx, world, camera, lang, selectedKey);
  }

  ctx.restore();
}

function drawTerrainDetail(ctx: CanvasRenderingContext2D, tile: HexTile, alpha: number) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const { x, y, seed } = tile;

  if (tile.terrain === 'mountain' || tile.terrain === 'volcano') {
    const isVolc = tile.terrain === 'volcano';
    // Main mountain peak
    ctx.beginPath();
    ctx.moveTo(x - 8.5, y + 5.5);
    ctx.lineTo(x, y - 8.2);
    ctx.lineTo(x + 8.5, y + 5.5);
    ctx.closePath();
    ctx.fillStyle = isVolc ? '#473D45' : '#4E5763';
    ctx.fill();

    // Sunlit left slope
    ctx.beginPath();
    ctx.moveTo(x - 8.5, y + 5.5);
    ctx.lineTo(x, y - 8.2);
    ctx.lineTo(x - 1, y + 5.5);
    ctx.closePath();
    ctx.fillStyle = isVolc ? '#665761' : '#7B8594';
    ctx.fill();

    if (isVolc) {
      // Volcano snow crown + subtle caldera ember
      ctx.beginPath();
      ctx.moveTo(x - 3.6, y - 2.3);
      ctx.lineTo(x, y - 8.2);
      ctx.lineTo(x + 3.6, y - 2.3);
      ctx.closePath();
      ctx.fillStyle = '#F2F5F8';
      ctx.fill();

      ctx.fillStyle = '#F05D3B';
      ctx.beginPath();
      ctx.arc(x, y - 7.8, 1.8, 0, Math.PI * 2);
      ctx.fill();
    } else if (tile.elevation > 1550) {
      // Snow cap for Japanese Alps & high peaks
      ctx.beginPath();
      ctx.moveTo(x - 3.8, y - 2.2);
      ctx.lineTo(x, y - 8.2);
      ctx.lineTo(x + 3.8, y - 2.2);
      ctx.lineTo(x + 1.2, y - 3.2);
      ctx.lineTo(x - 1.2, y - 1.8);
      ctx.closePath();
      ctx.fillStyle = '#ECF2F7';
      ctx.fill();
    }
  } else if (tile.terrain === 'hills') {
    // Gentle double mound hills
    ctx.fillStyle = '#736744';
    ctx.beginPath();
    ctx.arc(x - 3.5, y + 3, 5.2, Math.PI, 0);
    ctx.arc(x + 3.8, y + 3.5, 4.4, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = 'rgba(235, 224, 185, 0.28)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  } else if (tile.terrain === 'forest') {
    // Cluster of 3 miniature Japanese cedar/pine canopies
    const offsets = [
      [-4.2, -2.5],
      [3.8, -1.2],
      [-0.5, 3.6],
    ];
    for (const [ox, oy] of offsets) {
      const tx = x + ox + (seed - 0.5) * 2;
      const ty = y + oy;
      ctx.fillStyle = '#1E402E';
      ctx.beginPath();
      ctx.moveTo(tx - 3.2, ty + 2.8);
      ctx.lineTo(tx, ty - 3.6);
      ctx.lineTo(tx + 3.2, ty + 2.8);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#2E6346';
      ctx.beginPath();
      ctx.moveTo(tx - 2.4, ty + 1.4);
      ctx.lineTo(tx, ty - 3.6);
      ctx.lineTo(tx + 0.5, ty + 1.4);
      ctx.closePath();
      ctx.fill();
    }
  } else if (tile.terrain === 'urban') {
    // Illuminated modern Japanese city blocks
    ctx.fillStyle = 'rgba(30, 26, 24, 0.45)';
    ctx.fillRect(x - 6, y - 4, 4, 4);
    ctx.fillRect(x + 1, y - 5, 5, 5);
    ctx.fillRect(x - 4, y + 1, 5, 4);
    ctx.fillStyle = 'rgba(255, 222, 140, 0.72)';
    ctx.fillRect(x - 5, y - 3, 1.8, 1.8);
    ctx.fillRect(x + 2.2, y - 3.8, 2.2, 2.2);
    ctx.fillRect(x - 2.8, y + 2, 2, 1.8);
    ctx.fillRect(x + 2.5, y + 1.5, 2.4, 2.2);
  } else if (tile.terrain === 'grassland') {
    // Subtle terraced rice paddy lines
    ctx.strokeStyle = 'rgba(180, 215, 118, 0.35)';
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.moveTo(x - 6, y - 2);
    ctx.lineTo(x + 5, y - 2);
    ctx.moveTo(x - 5, y + 2.5);
    ctx.lineTo(x + 6, y + 2.5);
    ctx.stroke();
  }

  ctx.restore();
}

function drawTileYieldPips(ctx: CanvasRenderingContext2D, tile: HexTile) {
  const items: { val: number; color: string }[] = [];
  if (tile.yields.gold >= 3) items.push({ val: tile.yields.gold, color: '#F2C14E' });
  if (tile.yields.food >= 3) items.push({ val: tile.yields.food, color: '#70C763' });
  if (tile.yields.production >= 3) items.push({ val: tile.yields.production, color: '#E88342' });
  if (tile.yields.science >= 3) items.push({ val: tile.yields.science, color: '#58C4F6' });
  if (tile.yields.culture >= 3) items.push({ val: tile.yields.culture, color: '#E07AD2' });

  const shown = items.slice(0, 3);
  if (shown.length === 0) return;

  const spacing = 7.4;
  const startX = tile.x - ((shown.length - 1) * spacing) / 2;
  const y = tile.y + 6.5;

  ctx.save();
  ctx.font = '700 5.8px "IBM Plex Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < shown.length; i++) {
    const px = startX + i * spacing;
    ctx.fillStyle = 'rgba(10, 14, 22, 0.82)';
    ctx.beginPath();
    ctx.arc(px, y, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = shown[i].color;
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.fillStyle = shown[i].color;
    ctx.fillText(String(shown[i].val), px, y + 0.3);
  }
  ctx.restore();
}

function drawWonderMedallion(
  ctx: CanvasRenderingContext2D,
  tile: HexTile,
  zoom: number,
  lang: Lang,
) {
  const wonder = tile.wonder;
  if (!wonder) return;
  const r = 7.5 / Math.pow(zoom, 0.25);

  ctx.save();
  // Outer brass halo
  ctx.fillStyle = wonder.kind === 'natural' ? '#17362D' : '#2C1F14';
  ctx.strokeStyle = '#F5C451';
  ctx.lineWidth = 1.6 / Math.pow(zoom, 0.25);
  ctx.beginPath();
  ctx.arc(tile.x, tile.y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Four-point star glyph
  ctx.fillStyle = '#FFE394';
  ctx.beginPath();
  const s = r * 0.56;
  ctx.moveTo(tile.x, tile.y - s);
  ctx.lineTo(tile.x + s * 0.28, tile.y - s * 0.28);
  ctx.lineTo(tile.x + s, tile.y);
  ctx.lineTo(tile.x + s * 0.28, tile.y + s * 0.28);
  ctx.lineTo(tile.x, tile.y + s);
  ctx.lineTo(tile.x - s * 0.28, tile.y + s * 0.28);
  ctx.lineTo(tile.x - s, tile.y);
  ctx.lineTo(tile.x - s * 0.28, tile.y - s * 0.28);
  ctx.closePath();
  ctx.fill();

  if (zoom >= 0.82) {
    const label = lang === 'zh' ? wonder.nameZh : lang === 'ja' ? wonder.nameJa : wonder.nameEn;
    ctx.font = `600 ${Math.max(8, 10 / Math.pow(zoom, 0.35))}px "Noto Sans SC", "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(10, 14, 22, 0.82)';
    const w = ctx.measureText(label).width + 8;
    ctx.fillRect(tile.x - w / 2, tile.y + r + 2, w, 13);
    ctx.fillStyle = '#FFE59E';
    ctx.fillText(label, tile.x, tile.y + r + 11.5);
  }
  ctx.restore();
}

function drawResourceMedallion(ctx: CanvasRenderingContext2D, tile: HexTile, zoom: number) {
  const res = tile.resource;
  if (!res) return;
  const r = 6.2 / Math.pow(zoom, 0.22);

  ctx.save();
  ctx.fillStyle = res.kind === 'luxury' ? 'rgba(42, 23, 46, 0.92)' : 'rgba(18, 36, 54, 0.92)';
  ctx.strokeStyle = res.kind === 'luxury' ? '#E38CD4' : '#65C8F2';
  ctx.lineWidth = 1.2 / Math.pow(zoom, 0.25);
  ctx.beginPath();
  ctx.arc(tile.x, tile.y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#F7F3EA';
  ctx.font = `700 ${Math.max(6.5, r * 1.15)}px "Noto Serif SC", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(res.symbol, tile.x, tile.y + 0.5);
  ctx.restore();
}

function drawOceanLabels(ctx: CanvasRenderingContext2D, zoom: number, lang: Lang) {
  const labels = [
    {
      lat: 38.6,
      lon: 134.8,
      zh: '日 本 海',
      ja: '日 本 海',
      en: 'SEA OF JAPAN',
    },
    {
      lat: 33.4,
      lon: 141.6,
      zh: '太 平 洋',
      ja: '太 平 洋',
      en: 'PACIFIC OCEAN',
    },
    {
      lat: 29.8,
      lon: 127.8,
      zh: '东 海',
      ja: '東 シ ナ 海',
      en: 'EAST CHINA SEA',
    },
    {
      lat: 44.8,
      lon: 144.6,
      zh: '鄂霍次克海',
      ja: 'オホーツク海',
      en: 'SEA OF OKHOTSK',
    },
  ];

  ctx.save();
  ctx.font = `500 ${15 / Math.pow(zoom, 0.45)}px "Cinzel", "Noto Serif SC", serif`;
  ctx.fillStyle = 'rgba(145, 182, 214, 0.22)';
  ctx.textAlign = 'center';
  for (const item of labels) {
    const pt = latLonToWorld(item.lat, item.lon);
    const text = lang === 'zh' ? item.zh : lang === 'ja' ? item.ja : item.en;
    ctx.fillText(text, pt.x, pt.y);
  }
  ctx.restore();
}

function drawCityBanners(
  ctx: CanvasRenderingContext2D,
  world: GeneratedWorld,
  camera: CameraState,
  lang: Lang,
  selectedKey: string | null,
) {
  // Sort so larger hubs & capital render on top
  const cityTiles: HexTile[] = [];
  for (const t of world.landTiles) {
    if (t.city) cityTiles.push(t);
  }
  cityTiles.sort((a, b) => (a.city!.civPop || 0) - (b.city!.civPop || 0));

  const invScale = 1 / Math.pow(camera.zoom, 0.65);

  for (const tile of cityTiles) {
    const city = tile.city!;
    // Progressive decluttering by zoom level
    if (camera.zoom < 0.56 && !city.isMajorHub) continue;
    if (camera.zoom < 0.78 && city.civPop < 5 && !city.isMajorHub) continue;

    const isSelected = tile.key === selectedKey;
    const label = lang === 'zh' ? city.nameZh : lang === 'ja' ? city.nameJa : city.nameEn;

    ctx.save();
    ctx.translate(tile.x, tile.y - 10 * invScale);
    ctx.scale(invScale, invScale);

    ctx.font = city.isCapital
      ? '700 12.5px "Noto Sans SC", "Plus Jakarta Sans", sans-serif'
      : '600 11px "Noto Sans SC", "Plus Jakarta Sans", sans-serif';
    const textW = ctx.measureText(label).width;
    const popW = 20;
    const starW = city.isCapital ? 13 : 0;
    const padR = 8;
    const bannerW = popW + starW + textW + padR;
    const bannerH = city.isCapital ? 21 : 18.5;
    const bx = -bannerW / 2;
    const by = -bannerH / 2;

    // Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    roundRect(ctx, bx + 1, by + 2, bannerW, bannerH, 4);
    ctx.fill();

    // Banner body (Civilization-style obsidian ribbon with brass trim)
    ctx.fillStyle = isSelected
      ? 'rgba(38, 30, 18, 0.96)'
      : city.isCapital
        ? 'rgba(26, 20, 16, 0.94)'
        : 'rgba(15, 20, 29, 0.90)';
    roundRect(ctx, bx, by, bannerW, bannerH, 4);
    ctx.fill();

    ctx.strokeStyle = isSelected
      ? '#FFD166'
      : city.isCapital
        ? '#E6B655'
        : 'rgba(205, 175, 118, 0.58)';
    ctx.lineWidth = isSelected || city.isCapital ? 1.5 : 1.0;
    ctx.stroke();

    // Population badge segment on left
    ctx.fillStyle = city.isCapital ? '#C83E32' : '#26384F';
    roundRectLeft(ctx, bx + 0.5, by + 0.5, popW, bannerH - 1, 3.5);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 10px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(city.civPop), bx + popW / 2 + 0.5, 0.5);

    // Capital star
    let cursorX = bx + popW + 4;
    if (city.isCapital) {
      ctx.fillStyle = '#FFD166';
      ctx.font = '700 10px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('★', cursorX, 0.5);
      cursorX += starW;
    }

    // City name
    ctx.fillStyle = city.isCapital ? '#FFF5DC' : '#ECE7DC';
    ctx.font = city.isCapital
      ? '700 12px "Noto Sans SC", "Plus Jakarta Sans", sans-serif'
      : '600 11px "Noto Sans SC", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(label, cursorX + 1, 0.5);

    // District indicator dots underneath banner when zoomed in
    if (camera.zoom >= 0.85 && city.districts.length > 0) {
      const dotR = 2.6;
      const gap = 7;
      const totalW = (city.districts.length - 1) * gap;
      city.districts.forEach((d, idx) => {
        const dx = -totalW / 2 + idx * gap;
        const dy = bannerH / 2 + 4.5;
        ctx.fillStyle = '#0D131D';
        ctx.beginPath();
        ctx.arc(dx, dy, dotR + 0.9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = DISTRICT_NAMES[d].color;
        ctx.beginPath();
        ctx.arc(dx, dy, dotR, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    ctx.restore();
  }
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function roundRectLeft(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function getCapitalCityCoords() {
  const tokyo = CITIES.find((c) => c.isCapital)!;
  return latLonToWorld(tokyo.lat, tokyo.lon);
}
