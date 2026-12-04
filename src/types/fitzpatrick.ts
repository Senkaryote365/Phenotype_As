export type CountryKey =
  | 'india'
  | 'pakistan'
  | 'afghanistan'
  | 'bangladesh'
  | 'china'
  | 'indonesia'
  | 'thailand'
  | 'srilanka';

export type FitzpatrickIndex = 0 | 1 | 2 | 3 | 4 | 5;

export type FitzpatrickTuple = [number, number, number, number, number, number];

export interface FitzpatrickMeta {
  id: FitzpatrickIndex;
  code: string;
  short: string;
  label: string;
  uv: string;
  color: string;
  textDark: boolean;
}

export interface DivisionRecord {
  name: string;
  type: string;
  region: string;
  pop: number;
  fitz: FitzpatrickTuple;
  notes: string;
}

export interface EnrichedDivision extends DivisionRecord {
  id: number;
  countryKey: CountryKey;
  countryName: string;
  countryFlag: string;
  abs: FitzpatrickTuple;
  domIdx: FitzpatrickIndex;
}

export interface CountryDefinition {
  key: CountryKey;
  name: string;
  flag: string;
  unitLabel: string;
  unitPlural: string;
  badgeText: string;
  searchPlaceholder: string;
  regions: string[];
  raw: DivisionRecord[];
}

export interface EnrichedCountry extends Omit<CountryDefinition, 'raw'> {
  data: EnrichedDivision[];
  totalPop: number;
  nationalAbs: FitzpatrickTuple;
  nationalPct: FitzpatrickTuple;
}

export type SortOption =
  | 'pop-desc'
  | 'pop-asc'
  | 'name-asc'
  | 'fitz-0'
  | 'fitz-1'
  | 'fitz-2'
  | 'fitz-3'
  | 'fitz-4'
  | 'fitz-5';

export type ViewMode = 'grid' | 'table';
export type ChartMode = 'pct' | 'abs';

export interface ToastItem {
  id: number;
  message: string;
  type: 'info' | 'success';
}
