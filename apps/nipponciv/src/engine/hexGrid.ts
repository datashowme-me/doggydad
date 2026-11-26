import { CITIES, RESOURCES, SHINKANSEN_LINES, WONDERS } from '../data/citiesAndWonders';
import {
  ALLUVIAL_PLAINS,
  ISLAND_POLYGONS,
  LAKE_BIWA_POLYGON,
  LatLon,
  MAJOR_RIVERS,
  MOUNTAIN_MASSIFS,
} from '../data/geography';
import { PREFECTURE_MAP, PREFECTURES } from '../data/prefectures';
import { HexTile, Lang, LensId, TerrainType } from '../types';

/**
 * Projection calibrated for the Japanese Archipelago (centered ~36.2°N, 137.0°E).
 * Uses equirectangular with cos(36.2°) longitude correction so islands preserve true proportions.
 */
export const ORIGIN_LAT = 36.2;
export const ORIGIN_LON = 137.0;
export const COS_LAT = Math.cos((ORIGIN_LAT * Math.PI) / 180);
export const DEG_SCALE = 118; // world pixels per degree of latitude
export const HEX_SIZE = 15.5; // pointy-top hex radius in world units (~15 km real resolution)

export function latLonToWorld(lat: number, lon: number): { x: number; y: number } {
  const x = (lon - ORIGIN_LON) * COS_LAT * DEG_SCALE;
  const y = -(lat - ORIGIN_LAT) * DEG_SCALE;
  return { x, y };
}

export function worldToLatLon(x: number, y: number): { lat: number; lon: number } {
  const lat = ORIGIN_LAT - y / DEG_SCALE;
  const lon = ORIGIN_LON + x / (COS_LAT * DEG_SCALE);
  return { lat, lon };
}

const SQRT3 = Math.sqrt(3);

export function axialToWorld(q: number, r: number): { x: number; y: number } {
  const x = HEX_SIZE * (SQRT3 * q + (SQRT3 / 2) * r);
  const y = HEX_SIZE * (1.5 * r);
  return { x, y };
}

export function worldToAxial(x: number, y: number): { q: number; r: number } {
  const qf = ((SQRT3 / 3) * x - (1 / 3) * y) / HEX_SIZE;
  const rf = ((2 / 3) * y) / HEX_SIZE;
  return axialRound(qf, rf);
}

function axialRound(qf: number, rf: number): { q: number; r: number } {
  const sf = -qf - rf;
  let q = Math.round(qf);
  let r = Math.round(rf);
  const s = Math.round(sf);
  const dq = Math.abs(q - qf);
  const dr = Math.abs(r - rf);
  const ds = Math.abs(s - sf);
  if (dq > dr && dq > ds) {
    q = -r - s;
  } else if (dr > ds) {
    r = -q - s;
  }
  return { q, r };
}

/** Pointy-top hex neighbor offsets matching edge index 0..5 */
export const HEX_DIRS: [number, number][] = [
  [1, 0], // edge 0 (right-ish)
  [0, 1], // edge 1 (bottom-right)
  [-1, 1], // edge 2 (bottom-left)
  [-1, 0], // edge 3 (left)
  [0, -1], // edge 4 (top-left)
  [1, -1], // edge 5 (top-right)
];

function pointInPolygon(lat: number, lon: number, poly: LatLon[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const yi = poly[i][0];
    const xi = poly[i][1];
    const yj = poly[j][0];
    const xj = poly[j][1];
    const intersect =
      yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function distToSegmentSq(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
): number {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  let t = 0;
  if (lenSq > 1e-10) {
    t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
  }
  const cx = ax + t * dx;
  const cy = ay + t * dy;
  return (px - cx) * (px - cx) + (py - cy) * (py - cy);
}

function minDistToPolyline(lat: number, lon: number, pts: LatLon[]): number {
  let minSq = Infinity;
  for (let i = 0; i < pts.length - 1; i++) {
    const dSq = distToSegmentSq(
      lon * COS_LAT,
      lat,
      pts[i][1] * COS_LAT,
      pts[i][0],
      pts[i + 1][1] * COS_LAT,
      pts[i + 1][0],
    );
    if (dSq < minSq) minSq = dSq;
  }
  return Math.sqrt(minSq);
}

function hash2D(q: number, r: number): number {
  let h = (q * 374761393 + r * 668265263) ^ 0x5bf03635;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function assignPrefecture(lat: number, lon: number, islandName: string): string {
  if (islandName === 'Hokkaido') return 'hokkaido';
  if (islandName === 'Okinawa') return 'okinawa';
  if (islandName === 'Sado') return 'niigata';
  if (islandName === 'Awaji') return 'hyogo';
  if (islandName === 'Tsushima') return 'nagasaki';
  if (islandName === 'Amakusa') return 'kumamoto';
  if (islandName === 'Yakushima' || islandName === 'Tanegashima' || islandName === 'Amami') {
    return 'kagoshima';
  }
  if (islandName === 'Oki') return 'shimane';

  const allowedRegion =
    islandName === 'Shikoku'
      ? (r: string) => r === 'shikoku'
      : islandName === 'Kyushu'
        ? (r: string) => r === 'kyushu'
        : (r: string) =>
            r === 'tohoku' || r === 'kanto' || r === 'chubu' || r === 'kansai' || r === 'chugoku';

  let bestId = 'tokyo';
  let bestDist = Infinity;

  for (const pref of PREFECTURES) {
    if (!allowedRegion(pref.region)) continue;
    if (pref.id === 'okinawa') continue;

    const candidates: LatLon[] = [[pref.lat, pref.lon], ...(pref.anchors ?? [])];
    for (const [alat, alon] of candidates) {
      const dLat = lat - alat;
      const dLon = (lon - alon) * COS_LAT;
      const d = dLat * dLat + dLon * dLon;
      if (d < bestDist) {
        bestDist = d;
        bestId = pref.id;
      }
    }
  }
  return bestId;
}

export interface GeneratedWorld {
  tiles: HexTile[];
  tileMap: Map<string, HexTile>;
  landTiles: HexTile[];
  prefectureTiles: Map<string, HexTile[]>;
  bounds: { minX: number; maxX: number; minY: number; maxY: number };
}

export function generateJapanHexWorld(): GeneratedWorld {
  const minLat = 25.0;
  const maxLat = 46.2;
  const minLon = 126.2;
  const maxLon = 146.8;

  const topLeft = latLonToWorld(maxLat, minLon);
  const bottomRight = latLonToWorld(minLat, maxLon);

  const minR = Math.floor(topLeft.y / (HEX_SIZE * 1.5)) - 3;
  const maxR = Math.ceil(bottomRight.y / (HEX_SIZE * 1.5)) + 3;

  const tileMap = new Map<string, HexTile>();
  const tiles: HexTile[] = [];
  const landTiles: HexTile[] = [];
  const prefectureTiles = new Map<string, HexTile[]>();

  // Step 1: Generate all hexes covering bounding box
  for (let r = minR; r <= maxR; r++) {
    const minQ = Math.floor((topLeft.x / (HEX_SIZE * SQRT3)) - r / 2) - 3;
    const maxQ = Math.ceil((bottomRight.x / (HEX_SIZE * SQRT3)) - r / 2) + 3;

    for (let q = minQ; q <= maxQ; q++) {
      const { x, y } = axialToWorld(q, r);
      const { lat, lon } = worldToLatLon(x, y);

      if (lat < minLat - 1.2 || lat > maxLat + 1.2 || lon < minLon - 1.5 || lon > maxLon + 1.5) {
        continue;
      }

      let islandName: string | null = null;
      for (const poly of ISLAND_POLYGONS) {
        if (pointInPolygon(lat, lon, poly.points)) {
          islandName = poly.name;
          break;
        }
      }

      const isBiwa = islandName === 'Honshu' && pointInPolygon(lat, lon, LAKE_BIWA_POLYGON);
      const isLand = islandName !== null && !isBiwa;
      const seed = hash2D(q, r);

      let elevation = 0;
      let isVolcanoPeak = false;
      let terrain: TerrainType = isBiwa ? 'lake' : 'deep_ocean';
      let prefectureId: string | null = isBiwa ? 'shiga' : null;
      let forestDensity = 0;
      let hasRiver = false;
      let hasShinkansen = false;
      let urbanFactor = 0;

      if (isLand && islandName) {
        prefectureId = assignPrefecture(lat, lon, islandName);

        // Compute realistic elevation from mountain massifs + alluvial plain suppression
        let elev = 90 + seed * 160;
        for (const m of MOUNTAIN_MASSIFS) {
          const dLat = lat - m.lat;
          const dLon = (lon - m.lon) * COS_LAT;
          const dist = Math.sqrt(dLat * dLat + dLon * dLon);
          if (dist < m.radius * 2.4) {
            const contrib = m.height * Math.exp(-(dist * dist) / (2 * m.radius * m.radius * 0.55));
            elev = Math.max(elev, contrib + seed * 120);
            if (m.volcano && dist < 0.14) {
              isVolcanoPeak = true;
            }
          }
        }

        // Suppress elevation on major alluvial plains
        let plainFactor = 0;
        for (const p of ALLUVIAL_PLAINS) {
          const dLat = lat - p.lat;
          const dLon = (lon - p.lon) * COS_LAT;
          const dist = Math.sqrt(dLat * dLat + dLon * dLon);
          if (dist < p.radius) {
            plainFactor = Math.max(plainFactor, 1 - dist / p.radius);
          }
        }
        elev = Math.round(elev * (1 - plainFactor * 0.82));
        elevation = Math.max(5, elev);

        // River proximity
        for (const riv of MAJOR_RIVERS) {
          if (minDistToPolyline(lat, lon, riv.points) < 0.14) {
            hasRiver = true;
            break;
          }
        }

        // Shinkansen proximity
        for (const line of SHINKANSEN_LINES) {
          if (minDistToPolyline(lat, lon, line.points) < 0.15) {
            hasShinkansen = true;
            break;
          }
        }

        // Urban concentration factor from nearby major cities
        for (const c of CITIES) {
          const dLat = lat - c.lat;
          const dLon = (lon - c.lon) * COS_LAT;
          const dist = Math.sqrt(dLat * dLat + dLon * dLon);
          const influenceRadius = c.civPop >= 15 ? 0.52 : c.civPop >= 8 ? 0.34 : 0.2;
          if (dist < influenceRadius) {
            const f = (1 - dist / influenceRadius) * Math.min(1, c.civPop / 14);
            urbanFactor = Math.max(urbanFactor, f);
          }
        }

        // Classify terrain biome
        if (isVolcanoPeak) {
          terrain = 'volcano';
        } else if (elevation >= 1380) {
          terrain = 'mountain';
        } else if (urbanFactor >= 0.48 && elevation < 420) {
          terrain = 'urban';
        } else if (elevation >= 620) {
          terrain = 'hills';
          forestDensity = 0.55 + seed * 0.4;
        } else if (lat >= 43.8 && elevation < 620 && seed > 0.35) {
          terrain = 'tundra';
          forestDensity = 0.35;
        } else if (plainFactor > 0.32 || hasRiver) {
          terrain = seed > 0.45 ? 'grassland' : 'plains';
          forestDensity = 0.1;
        } else if (seed > 0.32) {
          terrain = 'forest';
          forestDensity = 0.72 + seed * 0.25;
        } else {
          terrain = seed > 0.16 ? 'plains' : 'grassland';
          forestDensity = 0.22;
        }
      }

      const key = `${q},${r}`;
      const tile: HexTile = {
        key,
        q,
        r,
        x,
        y,
        lat,
        lon,
        isLand,
        terrain,
        elevation,
        prefectureId,
        city: null,
        wonder: null,
        resource: null,
        hasRiver,
        hasShinkansen,
        forestDensity,
        yields: { gold: 0, food: 0, production: 0, science: 0, culture: 0 },
        urbanFactor,
        seed,
        borderEdges: [],
      };

      tileMap.set(key, tile);
      tiles.push(tile);
      if (isLand) {
        landTiles.push(tile);
        if (prefectureId) {
          const list = prefectureTiles.get(prefectureId) ?? [];
          list.push(tile);
          prefectureTiles.set(prefectureId, list);
        }
      }
    }
  }

  // Step 2: Mark coastal shallow shelf (ocean tiles within 2 hexes of land)
  for (const tile of tiles) {
    if (tile.isLand || tile.terrain === 'lake') continue;
    let nearLand = false;
    for (const [dq, dr] of HEX_DIRS) {
      const n = tileMap.get(`${tile.q + dq},${tile.r + dr}`);
      if (n && n.isLand) {
        nearLand = true;
        break;
      }
    }
    if (nearLand) {
      tile.terrain = 'coast';
    }
  }

  // Step 3: Snap Cities, Wonders, and Resources to nearest available land hexes
  const findNearestLand = (
    lat: number,
    lon: number,
    predicate?: (t: HexTile) => boolean,
  ): HexTile | null => {
    let best: HexTile | null = null;
    let bestD = Infinity;
    for (const t of landTiles) {
      if (predicate && !predicate(t)) continue;
      const dLat = t.lat - lat;
      const dLon = (t.lon - lon) * COS_LAT;
      const d = dLat * dLat + dLon * dLon;
      if (d < bestD) {
        bestD = d;
        best = t;
      }
    }
    return best;
  };

  for (const city of CITIES) {
    const target = findNearestLand(city.lat, city.lon, (t) => !t.city);
    if (target) {
      target.city = city;
      target.terrain = 'urban';
      target.urbanFactor = Math.max(target.urbanFactor, 0.9);
      target.prefectureId = city.prefectureId;
    }
  }

  for (const wonder of WONDERS) {
    const target = findNearestLand(wonder.lat, wonder.lon, (t) => !t.wonder && !t.city);
    if (target) {
      target.wonder = wonder;
      if (wonder.id === 'mt_fuji' || wonder.id === 'mt_aso') {
        target.terrain = 'volcano';
        target.elevation = wonder.id === 'mt_fuji' ? 3776 : 1592;
      }
    }
  }

  for (const res of RESOURCES) {
    const target = findNearestLand(
      res.lat,
      res.lon,
      (t) => !t.resource && !t.city && !t.wonder,
    );
    if (target) {
      target.resource = res;
    }
  }

  // Step 4: Precompute Prefecture border edges & Civilization per-hex Yields
  for (const tile of tiles) {
    if (!tile.isLand) {
      if (tile.terrain === 'coast') {
        tile.yields = { gold: 1, food: 2, production: 0, science: 0, culture: 0 };
      } else if (tile.terrain === 'lake') {
        tile.yields = { gold: 1, food: 3, production: 0, science: 1, culture: 1 };
      }
      continue;
    }

    // Borders
    for (let dir = 0; dir < 6; dir++) {
      const [dq, dr] = HEX_DIRS[dir];
      const n = tileMap.get(`${tile.q + dq},${tile.r + dr}`);
      if (n && n.isLand && n.prefectureId !== tile.prefectureId) {
        tile.borderEdges.push(dir);
      }
    }

    const pref = tile.prefectureId ? PREFECTURE_MAP[tile.prefectureId] : null;
    if (!pref) continue;

    // Map real-world prefecture data + local geography onto Civ 1..9 yields
    let gold = Math.round(
      1 + Math.min(5, Math.log10(pref.gdpTrillion + 1) * 2.1) + tile.urbanFactor * 3.5,
    );
    let food =
      tile.terrain === 'grassland'
        ? 4
        : tile.terrain === 'plains'
          ? 3
          : tile.terrain === 'mountain' || tile.terrain === 'volcano'
            ? 0
            : 2;
    food += Math.min(3, Math.round(pref.agriHundredM / 3800));
    if (tile.hasRiver) food += 1;

    let production =
      tile.terrain === 'hills' || tile.terrain === 'mountain'
        ? 3
        : tile.terrain === 'forest'
          ? 2
          : tile.terrain === 'urban'
            ? 3
            : 1;
    production += Math.min(4, Math.round(Math.sqrt(pref.mfgTrillion) * 0.6));

    let science = Math.round((pref.scienceIndex / 100) * 3 + tile.urbanFactor * 2.5);
    if (tile.city?.districts.includes('campus')) science += 3;

    let culture = Math.round((pref.cultureIndex / 100) * 3 + (tile.wonder ? 4 : 0));
    if (tile.city?.districts.includes('theater') || tile.city?.districts.includes('holy')) {
      culture += 2;
    }

    if (tile.resource) {
      if (tile.resource.kind === 'luxury') {
        gold += 2;
        culture += 1;
      } else {
        production += 2;
        science += 2;
      }
    }
    if (tile.wonder) {
      culture += 3;
      gold += 2;
    }

    tile.yields = {
      gold: Math.min(12, gold),
      food: Math.min(9, food),
      production: Math.min(10, production),
      science: Math.min(10, science),
      culture: Math.min(10, culture),
    };
  }

  return {
    tiles,
    tileMap,
    landTiles,
    prefectureTiles,
    bounds: {
      minX: topLeft.x,
      maxX: bottomRight.x,
      minY: topLeft.y,
      maxY: bottomRight.y,
    },
  };
}

function lerpColor(stops: [number, number, number][], t: number): string {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (stops.length - 1);
  const idx = Math.min(stops.length - 2, Math.floor(scaled));
  const f = scaled - idx;
  const a = stops[idx];
  const b = stops[idx + 1];
  const r = Math.round(a[0] + (b[0] - a[0]) * f);
  const g = Math.round(a[1] + (b[1] - a[1]) * f);
  const bl = Math.round(a[2] + (b[2] - a[2]) * f);
  return `rgb(${r},${g},${bl})`;
}

const LENS_PALETTES: Record<Exclude<LensId, 'terrain'>, [number, number, number][]> = {
  gdp: [
    [29, 38, 51],
    [74, 60, 34],
    [158, 117, 39],
    [223, 177, 73],
    [255, 240, 168],
  ],
  population: [
    [26, 36, 51],
    [82, 41, 73],
    [166, 52, 70],
    [232, 107, 66],
    [255, 217, 125],
  ],
  production: [
    [27, 34, 44],
    [71, 54, 43],
    [156, 86, 44],
    [217, 124, 54],
    [255, 190, 107],
  ],
  science: [
    [19, 33, 54],
    [27, 73, 120],
    [34, 130, 184],
    [75, 198, 232],
    [196, 245, 255],
  ],
  agriculture: [
    [26, 36, 32],
    [35, 77, 54],
    [60, 130, 72],
    [117, 184, 86],
    [216, 235, 134],
  ],
  culture: [
    [31, 27, 48],
    [77, 44, 105],
    [141, 66, 158],
    [212, 107, 168],
    [255, 209, 230],
  ],
  income: [
    [27, 40, 43],
    [35, 87, 89],
    [49, 145, 132],
    [112, 201, 158],
    [219, 247, 200],
  ],
  aging: [
    [33, 94, 110],
    [74, 150, 148],
    [201, 179, 107],
    [217, 119, 66],
    [184, 50, 50],
  ],
  seismic: [
    [29, 48, 59],
    [76, 100, 82],
    [201, 148, 50],
    [219, 84, 44],
    [168, 28, 44],
  ],
  power: [
    [34, 124, 133],
    [46, 168, 156],
    [217, 155, 56],
    [230, 184, 92],
  ],
  rail: [
    [27, 34, 48],
    [56, 68, 107],
    [111, 98, 173],
    [196, 132, 90],
    [255, 214, 112],
  ],
  snowfall: [
    [140, 99, 59],
    [76, 115, 92],
    [59, 113, 156],
    [138, 191, 230],
    [240, 248, 255],
  ],
  longevity: [
    [43, 41, 56],
    [59, 88, 120],
    [56, 148, 140],
    [105, 201, 151],
    [210, 247, 190],
  ],
};

export interface LensSample {
  normalized: number;
  color: string;
  formatted: string;
}

export function sampleTileLens(
  tile: HexTile,
  lens: LensId,
  lang: Lang = 'zh',
): LensSample | null {
  if (!tile.isLand || !tile.prefectureId) return null;
  const p = PREFECTURE_MAP[tile.prefectureId];
  if (!p) return null;

  if (lens === 'terrain') {
    return { normalized: tile.elevation / 3776, color: '', formatted: `${tile.elevation} m` };
  }

  let t = 0;
  let formatted = '';

  switch (lens) {
    case 'gdp': {
      // Log scale so mid-size prefectures remain distinguishable alongside Tokyo's ¥115.7T
      const localBoost = tile.urbanFactor * 0.2;
      t = Math.min(1, Math.log10(p.gdpTrillion / 1.8) / Math.log10(120 / 1.8) + localBoost);
      formatted = `¥${p.gdpTrillion.toFixed(1)}T`;
      break;
    }
    case 'population': {
      const localBoost = tile.urbanFactor * 0.25;
      t = Math.min(1, Math.log10(p.popThousands / 450) / Math.log10(14500 / 450) + localBoost);
      formatted =
        lang === 'en'
          ? p.popThousands >= 1000
            ? `${(p.popThousands / 1000).toFixed(2)}M`
            : `${p.popThousands}k`
          : `${(p.popThousands / 10).toFixed(1)}万`;
      break;
    }
    case 'production': {
      t = Math.min(1, Math.pow(p.mfgTrillion / 52, 0.45) + tile.urbanFactor * 0.12);
      formatted = `¥${p.mfgTrillion.toFixed(1)}T`;
      break;
    }
    case 'science': {
      t = Math.min(1, Math.max(0, (p.scienceIndex - 28) / 72 + (tile.city?.districts.includes('campus') ? 0.14 : 0)));
      formatted = `${p.scienceIndex} / 100`;
      break;
    }
    case 'agriculture': {
      t = Math.min(1, Math.pow(p.agriHundredM / 13200, 0.48));
      formatted =
        lang === 'en'
          ? p.agriHundredM >= 10000
            ? `¥${(p.agriHundredM / 10000).toFixed(2)}T`
            : `¥${(p.agriHundredM / 10).toFixed(0)}B`
          : p.agriHundredM >= 10000
            ? `¥${(p.agriHundredM / 10000).toFixed(2)}T`
            : `¥${p.agriHundredM}${lang === 'ja' ? '億' : '亿'}`;
      break;
    }
    case 'culture': {
      t = Math.min(1, Math.max(0, (p.cultureIndex - 48) / 52 + (tile.wonder ? 0.15 : 0)));
      formatted = `${p.cultureIndex} / 100`;
      break;
    }
    case 'income': {
      t = Math.min(1, Math.max(0, (p.incomeTenK - 240) / 336));
      formatted =
        lang === 'en' ? `¥${(p.incomeTenK / 100).toFixed(2)}M` : `¥${p.incomeTenK}万`;
      break;
    }
    case 'aging': {
      t = Math.min(1, Math.max(0, (p.agingPct - 22.5) / 16.8));
      formatted = `${p.agingPct.toFixed(1)}%`;
      break;
    }
    case 'seismic': {
      const volcanoBump = tile.terrain === 'volcano' ? 0.12 : 0;
      t = Math.min(1, Math.max(0, (p.seismicRisk - 48) / 50 + volcanoBump));
      formatted = `${p.seismicRisk} / 100`;
      break;
    }
    case 'power': {
      t = p.gridHz === 50 ? 0.18 + tile.urbanFactor * 0.15 : 0.78 + tile.urbanFactor * 0.18;
      formatted = `${p.gridHz}Hz`;
      break;
    }
    case 'rail': {
      const trackBoost = tile.hasShinkansen ? 0.22 : 0;
      t = Math.min(1, Math.max(0, (p.railIndex - 40) / 62 + trackBoost));
      formatted = `${p.railIndex} / 100`;
      break;
    }
    case 'snowfall': {
      const elevBump = tile.elevation > 1200 ? 0.18 : 0;
      t = Math.min(1, Math.pow(p.snowfallCm / 560, 0.52) + elevBump);
      formatted = `${p.snowfallCm} cm`;
      break;
    }
    case 'longevity': {
      t = Math.min(1, Math.max(0, (p.lifeExpectancy - 82.5) / 3.5));
      formatted =
        lang === 'en'
          ? `${p.lifeExpectancy.toFixed(1)} yrs`
          : `${p.lifeExpectancy.toFixed(1)}${lang === 'ja' ? '歳' : '岁'}`;
      break;
    }
  }

  return {
    normalized: t,
    color: lerpColor(LENS_PALETTES[lens], t),
    formatted,
  };
}
