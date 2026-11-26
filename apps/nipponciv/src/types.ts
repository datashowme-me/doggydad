export type Lang = 'zh' | 'ja' | 'en';

export type RegionId =
  | 'hokkaido'
  | 'tohoku'
  | 'kanto'
  | 'chubu'
  | 'kansai'
  | 'chugoku'
  | 'shikoku'
  | 'kyushu';

export type TerrainType =
  | 'deep_ocean'
  | 'coast'
  | 'lake'
  | 'plains'
  | 'grassland'
  | 'forest'
  | 'hills'
  | 'mountain'
  | 'volcano'
  | 'tundra'
  | 'urban';

export type LensId =
  | 'terrain'
  | 'gdp'
  | 'population'
  | 'production'
  | 'science'
  | 'agriculture'
  | 'culture'
  | 'income'
  | 'aging'
  | 'seismic'
  | 'power'
  | 'rail'
  | 'snowfall'
  | 'longevity';

export interface PrefectureData {
  id: string;
  code: number; // JIS X 0401 (1-47)
  nameZh: string;
  nameJa: string;
  nameEn: string;
  capitalZh: string;
  capitalJa: string;
  capitalEn: string;
  region: RegionId;
  lat: number;
  lon: number;
  /** Additional interior anchor points to ensure accurate Voronoi prefecture boundaries */
  anchors?: [number, number][];
  /** Real Prefectural GDP in ¥ Trillion (Cabinet Office SNA) */
  gdpTrillion: number;
  /** Population in thousands (e-Stat) */
  popThousands: number;
  /** Manufacturing shipment value in ¥ Trillion (METI) */
  mfgTrillion: number;
  /** Agricultural + Fishery output in ¥ 100 Million (MAFF) */
  agriHundredM: number;
  /** Science & R&D composite index 0-100 (MEXT / Patent Office) */
  scienceIndex: number;
  /** Culture & Inbound Tourism composite index 0-100 (JNTO / ACA) */
  cultureIndex: number;
  /** Per-capita prefectural income in ¥ 10,000 (Cabinet Office) */
  incomeTenK: number;
  /** Aging rate: % of population aged 65+ (e-Stat) */
  agingPct: number;
  /** 30-year Seismic & Volcanic hazard index 0-100 (J-SHIS / JMA) */
  seismicRisk: number;
  /** Healthy life expectancy / longevity score (years, MHLW avg M/F) */
  lifeExpectancy: number;
  /** Average annual snowfall depth in cm (JMA) */
  snowfallCm: number;
  /** Power grid frequency: 50Hz East Japan or 60Hz West Japan */
  gridHz: 50 | 60;
  /** Dominant power generation type */
  powerMixZh: string;
  powerMixEn: string;
  /** Shinkansen / rail connectivity index 0-100 */
  railIndex: number;
  /** Signature industries & cultural highlights */
  highlightsZh: string;
  highlightsJa: string;
  highlightsEn: string;
}

export type DistrictType =
  | 'commercial'
  | 'industrial'
  | 'campus'
  | 'theater'
  | 'harbor'
  | 'holy'
  | 'energy';

export interface CityData {
  id: string;
  prefectureId: string;
  nameZh: string;
  nameJa: string;
  nameEn: string;
  lat: number;
  lon: number;
  /** Civ-style city population badge (1-40) */
  civPop: number;
  /** Real metro / municipal population in 10k */
  realPopTenK: number;
  isCapital?: boolean;
  isMajorHub?: boolean;
  districts: DistrictType[];
  specialtyZh: string;
  specialtyJa: string;
  specialtyEn: string;
  notableOrgs: string[];
}

export interface WonderData {
  id: string;
  kind: 'natural' | 'world';
  nameZh: string;
  nameJa: string;
  nameEn: string;
  prefectureId: string;
  lat: number;
  lon: number;
  bonusZh: string;
  bonusJa: string;
  bonusEn: string;
  descZh: string;
  descJa: string;
  descEn: string;
}

export interface ResourceNode {
  id: string;
  kind: 'luxury' | 'strategic';
  symbol: string;
  nameZh: string;
  nameJa: string;
  nameEn: string;
  prefectureId: string;
  lat: number;
  lon: number;
  yieldBonus: string;
}

export interface ShinkansenLine {
  id: string;
  nameZh: string;
  nameJa: string;
  nameEn: string;
  color: string;
  points: [number, number][]; // [lat, lon]
}

export interface HexYields {
  gold: number;
  food: number;
  production: number;
  science: number;
  culture: number;
}

export interface HexTile {
  key: string;
  q: number;
  r: number;
  x: number; // world pixel x
  y: number; // world pixel y
  lat: number;
  lon: number;
  isLand: boolean;
  terrain: TerrainType;
  elevation: number; // meters
  prefectureId: string | null;
  city: CityData | null;
  wonder: WonderData | null;
  resource: ResourceNode | null;
  hasRiver: boolean;
  hasShinkansen: boolean;
  forestDensity: number; // 0..1
  yields: HexYields;
  /** Normalized 0..1 intensity for local urban / economic concentration */
  urbanFactor: number;
  /** Deterministic seed for subtle artistic tree/mountain placement */
  seed: number;
  /** Indices of neighbors (0..5) that belong to a different prefecture */
  borderEdges: number[];
}

export interface MapLayers {
  yields: boolean;
  shinkansen: boolean;
  borders: boolean;
  cities: boolean;
  wonders: boolean;
  powerDivider: boolean;
}
