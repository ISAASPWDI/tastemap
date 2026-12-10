import { sequentialRankKeys, type LibraryEntry, type PlaceInput } from '@tastemap/shared';

interface DemoPlace {
  name: string;
  cuisine: string;
  neighbourhood: string;
  lat: number;
  lng: number;
  priceLevel: number;
  visitCount: number;
}

const RANKED: DemoPlace[] = [
  { name: 'Brat', cuisine: 'Basque', neighbourhood: 'Shoreditch', lat: 51.5246, lng: -0.0767, priceLevel: 3, visitCount: 4 },
  { name: 'Tayyabs', cuisine: 'Pakistani', neighbourhood: 'Whitechapel', lat: 51.5173, lng: -0.0632, priceLevel: 1, visitCount: 6 },
  { name: 'St. JOHN', cuisine: 'British', neighbourhood: 'Smithfield', lat: 51.5205, lng: -0.1016, priceLevel: 3, visitCount: 2 },
  { name: 'Padella', cuisine: 'Italian', neighbourhood: 'Borough', lat: 51.5055, lng: -0.0907, priceLevel: 2, visitCount: 5 },
  { name: 'BAO', cuisine: 'Taiwanese', neighbourhood: 'Soho', lat: 51.5133, lng: -0.1355, priceLevel: 2, visitCount: 3 },
  { name: 'Dishoom', cuisine: 'Indian', neighbourhood: 'Covent Garden', lat: 51.5124, lng: -0.1268, priceLevel: 2, visitCount: 7 },
  { name: 'Xu', cuisine: 'Taiwanese', neighbourhood: 'Chinatown', lat: 51.5116, lng: -0.1322, priceLevel: 3, visitCount: 1 },
];

const WANT_TO_TRY: DemoPlace[] = [
  { name: 'Kiln', cuisine: 'Thai', neighbourhood: 'Soho', lat: 51.512, lng: -0.1363, priceLevel: 2, visitCount: 0 },
  { name: 'Bancone', cuisine: 'Italian', neighbourhood: 'Covent Garden', lat: 51.5106, lng: -0.1262, priceLevel: 2, visitCount: 0 },
  { name: 'Smoking Goat', cuisine: 'Thai', neighbourhood: 'Shoreditch', lat: 51.5243, lng: -0.0777, priceLevel: 2, visitCount: 0 },
  { name: 'Gymkhana', cuisine: 'Indian', neighbourhood: 'Mayfair', lat: 51.5094, lng: -0.1414, priceLevel: 4, visitCount: 0 },
];

function toPlace({ name, cuisine, neighbourhood, lat, lng, priceLevel }: DemoPlace): PlaceInput {
  return {
    provider: 'manual',
    externalId: null,
    name,
    cuisine,
    neighbourhood,
    city: 'London',
    lat,
    lng,
    priceLevel,
    logoUrl: null,
  };
}

export function buildDemoLibrary(createId: () => string, now: Date): LibraryEntry[] {
  const createdAt = now.toISOString();
  const keys = sequentialRankKeys(RANKED.length);

  const entry = (demo: DemoPlace, status: LibraryEntry['status'], rankKey: string | null): LibraryEntry => ({
    id: createId(),
    status,
    rankKey,
    visitCount: demo.visitCount,
    notes: null,
    createdAt,
    place: { ...toPlace(demo), id: createId() },
  });

  return [
    ...RANKED.map((demo, i) => entry(demo, 'BEEN', keys[i]!)),
    ...WANT_TO_TRY.map((demo) => entry(demo, 'WANT_TO_TRY', null)),
  ];
}
