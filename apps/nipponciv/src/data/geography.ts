/**
 * High-accuracy multi-polygon coastline outlines [lat, lon] for the Japanese Archipelago,
 * Lake Biwa cutout, major mountain massifs for elevation synthesis, and major rivers.
 */

export type LatLon = [number, number];

export const ISLAND_POLYGONS: { name: string; regionHint?: string; points: LatLon[] }[] = [
  // HOKKAIDO — iconic diamond shape + Shiretoko, Nemuro, Erimo, Shakotan & Oshima peninsulas
  {
    name: 'Hokkaido',
    regionHint: 'hokkaido',
    points: [
      [45.52, 141.93], // Cape Soya (Wakkanai)
      [45.15, 142.38],
      [44.62, 142.85],
      [44.32, 143.4],
      [44.02, 144.28], // Abashiri
      [44.08, 144.85],
      [44.35, 145.32], // Shiretoko tip
      [44.05, 145.18],
      [43.65, 145.12],
      [43.38, 145.81], // Nemuro Cape Nosappu
      [43.22, 145.52],
      [43.02, 144.95],
      [42.98, 144.38], // Kushiro
      [42.68, 143.65],
      [42.22, 143.32],
      [41.92, 143.25], // Cape Erimo
      [42.18, 142.82],
      [42.45, 142.25],
      [42.63, 141.6], // Tomakomai
      [42.33, 140.98], // Muroran
      [42.55, 140.45], // Uchiura Bay
      [42.18, 140.58],
      [41.8, 141.18], // Cape Esan
      [41.74, 140.73], // Hakodate
      [41.42, 140.12], // Matsumae
      [41.78, 140.02],
      [42.35, 139.85],
      [42.72, 140.22],
      [43.36, 140.48], // Shakotan Peninsula
      [43.18, 141.0], // Otaru
      [43.35, 141.42], // Ishikari Bay
      [43.95, 141.65], // Rumoi
      [44.82, 141.72],
      [45.35, 141.65],
    ],
  },
  // HONSHU — carefully traced peninsulas (Shimokita, Tsugaru, Ojika, Boso, Miura, Izu, Kii, Noto, Oga) & bays (Tokyo, Ise, Osaka, Suruga, Toyama)
  {
    name: 'Honshu',
    points: [
      // North Aomori (Tsugaru & Shimokita)
      [41.54, 140.91], // Oma tip (Shimokita)
      [41.42, 141.45], // Shiriyazaki
      [41.0, 141.38],
      [40.55, 141.55], // Hachinohe
      [40.02, 141.95], // Miyako
      [39.25, 141.92], // Kamaishi
      [38.85, 141.65],
      [38.3, 141.52], // Ojika Peninsula
      [38.22, 141.05], // Sendai Bay
      [37.75, 140.98],
      [37.0, 140.98], // Iwaki
      [36.35, 140.62], // Mito/Hitachi
      [35.72, 140.87], // Choshi Cape Inubo
      [35.22, 140.42],
      [34.9, 139.88], // Tateyama (Boso Peninsula tip)
      [35.3, 139.85], // East Tokyo Bay
      [35.65, 139.92], // Chiba/Funabashi inner Tokyo Bay
      [35.62, 139.77], // Tokyo Harbor
      [35.42, 139.65], // Yokohama
      [35.14, 139.62], // Miura Peninsula
      [35.3, 139.42], // Sagami Bay
      [35.12, 139.12], // Atami
      [34.6, 138.85], // Izu Peninsula tip (Shimoda)
      [35.08, 138.82], // Suruga Bay East
      [35.13, 138.58], // Fuji mouth
      [34.6, 138.22], // Omaezaki
      [34.65, 137.52], // Hamamatsu coast
      [34.58, 137.02], // Atsumi Peninsula
      [34.98, 136.84], // Nagoya / Ise Bay inner
      [34.65, 136.54], // Tsu
      [34.45, 136.9], // Shima Peninsula
      [34.05, 136.25],
      [33.44, 135.76], // Cape Shionomisaki (Kii Peninsula southernmost point)
      [33.75, 135.32], // Shirahama
      [34.22, 135.12], // Wakayama
      [34.48, 135.35], // Kansai/Sakai
      [34.68, 135.42], // Osaka Bay inner
      [34.66, 135.16], // Kobe
      [34.72, 134.55], // Himeji
      [34.52, 133.95], // Okayama / Kurashiki
      [34.38, 133.15], // Onomichi
      [34.25, 132.56], // Kure
      [34.34, 132.42], // Hiroshima
      [33.92, 132.12], // Yanai
      [34.0, 131.55], // Hofu
      [33.95, 130.94], // Shimonoseki (west tip of Honshu)
      // Sea of Japan coast heading northeast
      [34.38, 130.9],
      [34.45, 131.42], // Hagi
      [34.82, 132.02], // Hamada
      [35.42, 132.68], // Izumo
      [35.58, 133.25], // Shimane Peninsula
      [35.54, 134.22], // Tottori
      [35.66, 134.85], // Toyooka
      [35.76, 135.22], // Tango Peninsula
      [35.55, 135.65], // Wakasa Bay
      [35.72, 136.02], // Tsuruga
      [36.22, 136.15], // Fukui coast
      [36.68, 136.62], // Kanazawa coast
      [37.28, 136.68], // West Noto Peninsula
      [37.52, 137.32], // Tip of Noto Peninsula
      [37.1, 137.05], // Nanao
      [36.77, 137.12], // Toyama Bay
      [37.05, 137.85], // Itoigawa
      [37.25, 138.35], // Joetsu
      [37.94, 139.06], // Niigata
      [38.48, 139.48], // Murakami
      [38.95, 139.82], // Sakata
      [39.72, 140.05], // Akita
      [39.98, 139.72], // Oga Peninsula
      [40.45, 140.0],
      [41.25, 140.34], // Tsugaru Peninsula tip
      [40.86, 140.72], // Mutsu Bay south (Aomori)
      [41.15, 140.88], // Mutsu Bay north
    ],
  },
  // SHIKOKU — distinct four-corner island with Muroto & Ashizuri capes
  {
    name: 'Shikoku',
    points: [
      [34.36, 134.04], // Takamatsu
      [34.25, 134.62], // Naruto
      [33.85, 134.68], // Anan
      [33.25, 134.18], // Cape Muroto
      [33.52, 133.55], // Kochi / Tosa Bay
      [33.22, 133.22],
      [32.72, 133.01], // Cape Ashizuri
      [32.95, 132.68],
      [33.36, 132.35], // Uwajima
      [33.34, 132.02], // Sada Misaki Peninsula
      [33.82, 132.7], // Matsuyama
      [34.12, 133.0], // Imabari
      [33.98, 133.55], // Niihama
      [34.25, 133.78], // Marugame
    ],
  },
  // KYUSHU — Kitakyushu, Nagasaki/Shimabara, Ariake Sea, Satsuma & Osumi peninsulas
  {
    name: 'Kyushu',
    points: [
      [33.94, 130.96], // Moji / Kitakyushu
      [33.75, 131.02],
      [33.55, 131.68], // Kunisaki Peninsula
      [33.25, 131.65], // Oita Bay
      [33.24, 131.92], // Saganoseki
      [32.65, 131.78], // Nobeoka
      [31.92, 131.46], // Miyazaki
      [31.38, 131.35], // Nichinan
      [31.0, 130.67], // Cape Sata (Osumi Peninsula)
      [31.52, 130.72], // Kagoshima Bay east
      [31.62, 130.56], // Kagoshima
      [31.16, 130.58], // Cape Nagasakibana (Satsuma)
      [31.45, 130.18],
      [32.12, 130.18], // Akune
      [32.45, 130.48], // Yatsushiro
      [32.78, 130.58], // Kumamoto coast
      [33.05, 130.38], // Ariake Sea inner
      [32.72, 130.32], // Shimabara
      [32.62, 129.8], // Nagasaki Peninsula
      [33.15, 129.62], // Sasebo
      [33.52, 129.85], // Karatsu
      [33.62, 130.36], // Fukuoka / Hakata Bay
      [33.88, 130.68],
    ],
  },
  // SADO ISLAND (Niigata)
  {
    name: 'Sado',
    regionHint: 'niigata',
    points: [
      [38.33, 138.52],
      [38.1, 138.5],
      [37.82, 138.32],
      [37.86, 138.18],
      [38.05, 138.22],
      [38.24, 138.35],
    ],
  },
  // AWAJI ISLAND (Hyogo)
  {
    name: 'Awaji',
    regionHint: 'hyogo',
    points: [
      [34.61, 135.02],
      [34.34, 134.93],
      [34.2, 134.72],
      [34.35, 134.73],
      [34.55, 134.9],
    ],
  },
  // TSUSHIMA ISLAND (Nagasaki)
  {
    name: 'Tsushima',
    regionHint: 'nagasaki',
    points: [
      [34.7, 129.48],
      [34.4, 129.42],
      [34.09, 129.22],
      [34.18, 129.15],
      [34.55, 129.3],
    ],
  },
  // AMAKUSA ISLANDS (Kumamoto)
  {
    name: 'Amakusa',
    regionHint: 'kumamoto',
    points: [
      [32.55, 130.25],
      [32.3, 130.22],
      [32.18, 129.98],
      [32.48, 130.02],
    ],
  },
  // YAKUSHIMA (Kagoshima)
  {
    name: 'Yakushima',
    regionHint: 'kagoshima',
    points: [
      [30.46, 130.52],
      [30.34, 130.67],
      [30.22, 130.52],
      [30.34, 130.37],
    ],
  },
  // TANEGASHIMA (Kagoshima)
  {
    name: 'Tanegashima',
    regionHint: 'kagoshima',
    points: [
      [30.82, 131.07],
      [30.35, 131.02],
      [30.32, 130.88],
      [30.78, 130.94],
    ],
  },
  // AMAMI OSHIMA (Kagoshima)
  {
    name: 'Amami',
    regionHint: 'kagoshima',
    points: [
      [28.53, 129.72],
      [28.25, 129.52],
      [28.12, 129.24],
      [28.32, 129.28],
      [28.5, 129.55],
    ],
  },
  // OKINAWA MAIN ISLAND (Okinawa)
  {
    name: 'Okinawa',
    regionHint: 'okinawa',
    points: [
      [26.88, 128.27], // Cape Hedo
      [26.62, 128.26],
      [26.35, 127.98],
      [26.08, 127.77],
      [26.08, 127.63], // Itoman
      [26.28, 127.68], // Naha
      [26.52, 127.84], // Nago
      [26.74, 128.08],
    ],
  },
  // OKI ISLANDS (Shimane)
  {
    name: 'Oki',
    regionHint: 'shimane',
    points: [
      [36.32, 133.36],
      [36.15, 133.38],
      [36.12, 133.16],
      [36.28, 133.18],
    ],
  },
];

/** Lake Biwa interior freshwater cutout (Shiga Prefecture) */
export const LAKE_BIWA_POLYGON: LatLon[] = [
  [35.48, 136.14],
  [35.34, 136.24],
  [35.14, 136.08],
  [35.0, 135.9],
  [35.02, 135.85],
  [35.22, 135.94],
  [35.42, 136.02],
];

/**
 * Major mountain peaks & spines [lat, lon, peakElevationMeters, spreadDeg, isVolcano?]
 * Used to synthesize realistic topographic elevation across Japan's ~73% mountainous terrain!
 */
export const MOUNTAIN_MASSIFS: {
  lat: number;
  lon: number;
  height: number;
  radius: number;
  volcano?: boolean;
}[] = [
  // Mt. Fuji
  { lat: 35.36, lon: 138.73, height: 3776, radius: 0.25, volcano: true },
  // Northern Japanese Alps (Hida Mountains — Yarigatake, Hotaka, Tateyama)
  { lat: 36.45, lon: 137.65, height: 3150, radius: 0.45 },
  { lat: 36.25, lon: 137.65, height: 3100, radius: 0.42 },
  // Central & Southern Japanese Alps (Kiso & Akaishi Mountains)
  { lat: 35.68, lon: 138.22, height: 3180, radius: 0.4 },
  { lat: 35.8, lon: 137.82, height: 2950, radius: 0.35 },
  // Mt. Asama & Joshinetsu Highlands
  { lat: 36.4, lon: 138.52, height: 2568, radius: 0.36, volcano: true },
  { lat: 36.82, lon: 139.05, height: 2300, radius: 0.42 },
  // Nikko & Oze Mountains
  { lat: 36.8, lon: 139.5, height: 2450, radius: 0.38 },
  // Ou Mountains Spine (Tohoku backbone)
  { lat: 37.62, lon: 140.08, height: 1950, radius: 0.42 },
  { lat: 38.15, lon: 140.45, height: 1850, radius: 0.4 },
  { lat: 38.95, lon: 140.72, height: 1750, radius: 0.45 },
  { lat: 39.85, lon: 140.95, height: 2040, radius: 0.45 },
  { lat: 40.65, lon: 140.88, height: 1585, radius: 0.36 },
  // Dewa Mountains (Yamagata / Akita)
  { lat: 38.52, lon: 140.0, height: 1980, radius: 0.35 },
  { lat: 39.1, lon: 140.05, height: 2236, radius: 0.32, volcano: true },
  // Hokkaido Daisetsuzan & Hidaka Spine
  { lat: 43.66, lon: 142.85, height: 2291, radius: 0.65, volcano: true },
  { lat: 42.75, lon: 142.75, height: 2052, radius: 0.55 },
  { lat: 43.45, lon: 144.0, height: 1550, radius: 0.45 },
  { lat: 44.1, lon: 145.12, height: 1660, radius: 0.35 },
  { lat: 42.82, lon: 140.82, height: 1898, radius: 0.36, volcano: true }, // Mt. Yotei
  // Kii Mountains (Nara / Wakayama / Mie)
  { lat: 34.18, lon: 135.92, height: 1915, radius: 0.48 },
  // Chugoku Mountains (Mt. Daisen & Spine)
  { lat: 35.37, lon: 133.54, height: 1729, radius: 0.38 },
  { lat: 35.05, lon: 132.85, height: 1320, radius: 0.5 },
  { lat: 34.65, lon: 132.15, height: 1340, radius: 0.42 },
  // Shikoku Mountains (Mt. Ishizuchi & Mt. Tsurugi)
  { lat: 33.76, lon: 133.11, height: 1982, radius: 0.45 },
  { lat: 33.85, lon: 134.09, height: 1955, radius: 0.4 },
  // Kyushu Mountains — Mt. Aso, Kuju, Kirishima, Sakurajima
  { lat: 32.88, lon: 131.1, height: 1592, radius: 0.42, volcano: true },
  { lat: 33.08, lon: 131.24, height: 1791, radius: 0.35 },
  { lat: 32.35, lon: 131.05, height: 1700, radius: 0.42 },
  { lat: 31.93, lon: 130.86, height: 1700, radius: 0.32, volcano: true }, // Kirishima
  { lat: 31.58, lon: 130.66, height: 1117, radius: 0.2, volcano: true }, // Sakurajima
  { lat: 30.34, lon: 130.5, height: 1936, radius: 0.2 }, // Miyanouradake Yakushima
];

/** Major flat alluvial plains that suppress elevation for realistic urban/paddy basins */
export const ALLUVIAL_PLAINS: { lat: number; lon: number; radius: number }[] = [
  { lat: 35.95, lon: 139.8, radius: 0.65 }, // Kanto Plain
  { lat: 35.22, lon: 136.85, radius: 0.36 }, // Nobi Plain (Nagoya)
  { lat: 34.72, lon: 135.52, radius: 0.28 }, // Osaka Plain
  { lat: 37.75, lon: 139.02, radius: 0.38 }, // Echigo Plain (Niigata)
  { lat: 43.18, lon: 141.55, radius: 0.45 }, // Ishikari Plain (Sapporo)
  { lat: 42.92, lon: 143.2, radius: 0.42 }, // Tokachi Plain (Obihiro)
  { lat: 38.32, lon: 140.98, radius: 0.32 }, // Sendai Plain
  { lat: 33.25, lon: 130.42, radius: 0.36 }, // Chikugo / Saga Plain
  { lat: 34.62, lon: 133.9, radius: 0.25 }, // Okayama Plain
];

/** Major Japanese rivers [lat, lon][] for visual rendering and food yield bonuses */
export const MAJOR_RIVERS: { nameZh: string; nameEn: string; points: LatLon[] }[] = [
  {
    nameZh: '信浓川',
    nameEn: 'Shinano River',
    points: [
      [36.15, 138.48],
      [36.65, 138.22],
      [37.05, 138.68],
      [37.45, 138.84],
      [37.92, 139.04],
    ],
  },
  {
    nameZh: '利根川',
    nameEn: 'Tone River',
    points: [
      [36.85, 139.05],
      [36.38, 139.1],
      [36.18, 139.65],
      [35.9, 140.12],
      [35.74, 140.84],
    ],
  },
  {
    nameZh: '石狩川',
    nameEn: 'Ishikari River',
    points: [
      [43.68, 142.85],
      [43.77, 142.36],
      [43.52, 141.9],
      [43.25, 141.5],
    ],
  },
  {
    nameZh: '北上川',
    nameEn: 'Kitakami River',
    points: [
      [40.05, 141.22],
      [39.7, 141.15],
      [39.28, 141.12],
      [38.85, 141.22],
      [38.42, 141.32],
    ],
  },
  {
    nameZh: '木曾川',
    nameEn: 'Kiso River',
    points: [
      [35.9, 137.75],
      [35.48, 137.35],
      [35.38, 136.82],
      [35.06, 136.72],
    ],
  },
  {
    nameZh: '淀川',
    nameEn: 'Yodo River',
    points: [
      [35.02, 135.87],
      [34.88, 135.72],
      [34.72, 135.48],
    ],
  },
  {
    nameZh: '筑后川',
    nameEn: 'Chikugo River',
    points: [
      [33.12, 131.15],
      [33.32, 130.72],
      [33.3, 130.48],
      [33.16, 130.35],
    ],
  },
  {
    nameZh: '四万十川',
    nameEn: 'Shimanto River',
    points: [
      [33.38, 133.05],
      [33.2, 132.85],
      [32.98, 132.96],
    ],
  },
];

/** Itoigawa-Shizuoka 50Hz / 60Hz Japan Power Grid Frequency Divider Line */
export const POWER_DIVIDER_LINE: LatLon[] = [
  [37.25, 137.82], // Sea of Japan off Itoigawa
  [37.04, 137.86], // Itoigawa
  [36.55, 138.05], // Nagano/Niigata border
  [35.85, 138.28], // Southern Alps
  [35.35, 138.58], // Fujikawa River
  [34.95, 138.63], // Suruga Bay
  [34.55, 138.65], // Pacific Ocean
];
