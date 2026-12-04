'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { COUNTRIES, COUNTRY_LIST, FITZ_META } from '@/data/fitzpatrick';
import type {
  ChartMode,
  CountryKey,
  EnrichedDivision,
  FitzpatrickIndex,
  SortOption,
  ToastItem,
  ViewMode,
} from '@/types/fitzpatrick';
import { formatCompact, formatNumber } from '@/utils/format';
import { RegionalChart } from './RegionalChart';

const DetailModal = dynamic(
  () => import('./DetailModal').then((m) => m.DetailModal),
  { ssr: false }
);
const CompareModal = dynamic(
  () => import('./CompareModal').then((m) => m.CompareModal),
  { ssr: false }
);
const MethodologyModal = dynamic(
  () => import('./MethodologyModal').then((m) => m.MethodologyModal),
  { ssr: false }
);

function useAnimatedCounter(target: number, duration = 750): number {
  const [display, setDisplay] = useState<number>(target);
  const currentRef = useRef<number>(target);

  useEffect(() => {
    const startVal = currentRef.current;
    if (startVal === target) return;

    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextVal = Math.round(startVal + (target - startVal) * eased);
      currentRef.current = nextVal;
      setDisplay(nextVal);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        currentRef.current = target;
        setDisplay(target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, duration]);

  return display;
}

export function FitzpatrickAtlas() {
  const [countryKey, setCountryKey] = useState<CountryKey>('india');
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('All');
  const [entityFilter, setEntityFilter] = useState('all');
  const [sort, setSort] = useState<SortOption>('pop-desc');
  const [view, setView] = useState<ViewMode>('grid');
  const [chartMode, setChartMode] = useState<ChartMode>('pct');
  const [activeFitzHighlight, setActiveFitzHighlight] = useState<FitzpatrickIndex | null>(null);
  const [barHint, setBarHint] = useState('Hover segments for exact counts');

  const [detailDivision, setDetailDivision] = useState<EnrichedDivision | null>(null);
  const [compareOpen, setCompareOpen] = useState(false);
  const [methodologyOpen, setMethodologyOpen] = useState(false);
  const [comparePair, setComparePair] = useState<[number, number]>([0, 20]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastIdRef = useRef(0);

  const country = COUNTRIES[countryKey];
  const animatedTotalPop = useAnimatedCounter(country.totalPop, 750);

  const showToast = useCallback((message: string, type: 'info' | 'success' = 'info') => {
    const id = ++toastIdRef.current;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDetailDivision(null);
        setCompareOpen(false);
        setMethodologyOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const switchCountry = (nextKey: CountryKey) => {
    const next = COUNTRIES[nextKey];
    setCountryKey(nextKey);
    setSearch('');
    setRegion('All');
    setEntityFilter('all');
    setSort('pop-desc');
    setActiveFitzHighlight(null);
    if (next.data.length >= 2) {
      setComparePair([next.data[0].id, next.data[next.data.length - 1].id]);
    }
    showToast(`Switched atlas to ${next.flag} ${next.name} (${next.data.length} ${next.unitPlural})`, 'success');
  };

  const sortByFitzpatrick = (idx: FitzpatrickIndex) => {
    setActiveFitzHighlight(idx);
    setSort(`fitz-${idx}` as SortOption);
    showToast(`Sorted by highest ${FITZ_META[idx].code} (${FITZ_META[idx].label}) share`);
  };

  const handleSortChange = (nextSort: SortOption) => {
    setSort(nextSort);
    if (nextSort.startsWith('fitz-')) {
      setActiveFitzHighlight(Number(nextSort.split('-')[1]) as FitzpatrickIndex);
    } else {
      setActiveFitzHighlight(null);
    }
  };

  const resetFilters = () => {
    setSearch('');
    setRegion('All');
    setEntityFilter('all');
    setSort('pop-desc');
    setActiveFitzHighlight(null);
  };

  const exportCSV = () => {
    try {
      const headers = [
        'Country',
        'Division',
        'Type',
        'Region',
        'Projected_2026_Population',
        'Type_I_%',
        'Type_I_Pop',
        'Type_II_%',
        'Type_II_Pop',
        'Type_III_%',
        'Type_III_Pop',
        'Type_IV_%',
        'Type_IV_Pop',
        'Type_V_%',
        'Type_V_Pop',
        'Type_VI_%',
        'Type_VI_Pop',
      ];

      const rows = country.data.map((d) =>
        [
          `"${country.name}"`,
          `"${d.name}"`,
          `"${d.type}"`,
          `"${d.region}"`,
          d.pop,
          d.fitz[0],
          d.abs[0],
          d.fitz[1],
          d.abs[1],
          d.fitz[2],
          d.abs[2],
          d.fitz[3],
          d.abs[3],
          d.fitz[4],
          d.abs[4],
          d.fitz[5],
          d.abs[5],
        ].join(',')
      );

      const csvContent = [headers.join(','), ...rows].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${country.key}_fitzpatrick_2026_estimates.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      showToast(`Exported ${country.name} CSV (${country.data.length} divisions)`, 'success');
    } catch {
      showToast('Unable to export CSV in this environment.');
    }
  };

  const dominantText = useMemo(() => {
    const ranked = country.nationalPct
      .map((pct, i) => ({ pct, i }))
      .sort((a, b) => b.pct - a.pct);
    const topSum = (ranked[0].pct + ranked[1].pct).toFixed(1);
    return `${FITZ_META[ranked[0].i].code} & ${FITZ_META[ranked[1].i].code} (~${topSum}%)`;
  }, [country]);

  const entityTypes = useMemo(() => {
    const counts = new Map<string, number>();
    for (const d of country.data) {
      counts.set(d.type, (counts.get(d.type) ?? 0) + 1);
    }
    return Array.from(counts.entries());
  }, [country]);

  const filteredData = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = country.data.filter((item) => {
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q);
      const matchRegion = region === 'All' || item.region === region;
      const matchEntity = entityFilter === 'all' || item.type === entityFilter;
      return matchSearch && matchRegion && matchEntity;
    });

    if (sort === 'pop-desc') list.sort((a, b) => b.pop - a.pop);
    else if (sort === 'pop-asc') list.sort((a, b) => a.pop - b.pop);
    else if (sort === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort.startsWith('fitz-')) {
      const idx = Number(sort.split('-')[1]);
      list.sort((a, b) => b.fitz[idx] - a.fitz[idx] || b.pop - a.pop);
    }

    return list;
  }, [country, search, region, entityFilter, sort]);

  const filteredPop = useMemo(
    () => filteredData.reduce((sum, d) => sum + d.pop, 0),
    [filteredData]
  );

  const shareOfCountry =
    country.totalPop > 0 ? ((filteredPop / country.totalPop) * 100).toFixed(1) : '0.0';

  const highlightIdx = sort.startsWith('fitz-') ? Number(sort.split('-')[1]) : null;

  return (
    <>
      {/* Ambient Background Glow Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-32 -left-24 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl animate-floatSlow" />
        <div
          className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] bg-indigo-500/15 rounded-full blur-3xl animate-floatSlow"
          style={{ animationDelay: '-4s' }}
        />
        <div
          className="absolute -bottom-32 left-1/3 w-[32rem] h-[32rem] bg-rose-500/10 rounded-full blur-3xl animate-floatSlow"
          style={{ animationDelay: '-8s' }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03),transparent_60%)]" />
      </div>

      {/* Top Navigation / Header */}
      <header className="relative md:sticky md:top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
              <div className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-amber-400/25 via-orange-500/20 to-amber-900/30 border border-white/15 shadow-lg shadow-amber-900/20 overflow-hidden shrink-0">
                <div className="grid grid-cols-3 gap-0.5 w-5 h-5 sm:w-6 sm:h-6 rounded-md overflow-hidden">
                  <span className="bg-fitz1" />
                  <span className="bg-fitz2" />
                  <span className="bg-fitz3" />
                  <span className="bg-fitz4" />
                  <span className="bg-fitz5" />
                  <span className="bg-fitz6" />
                </div>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-base sm:text-xl font-bold tracking-tight bg-gradient-to-r from-white via-amber-100 to-amber-300 bg-clip-text text-transparent truncate">
                    {country.flag} {country.name} Fitzpatrick Phototype Atlas
                  </h1>
                  <span className="px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/25 shrink-0">
                    2026 Est.
                  </span>
                </div>
                <p className="hidden sm:block text-xs sm:text-sm text-slate-400">
                  State &amp; Province Population Distribution Across Fitzpatrick Skin Types I–VI
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 sm:flex items-center gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-medium bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-200 transition-all duration-200 shadow-sm hover:shadow-amber-500/10 cursor-pointer"
              >
                <svg className="w-4 h-4 text-amber-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                <span className="truncate">Compare</span>
              </button>

              <button
                type="button"
                onClick={exportCSV}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-medium bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-200 transition-all duration-200 cursor-pointer"
              >
                <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4" />
                </svg>
                <span className="truncate">CSV</span>
                <span className="hidden sm:inline">Export</span>
              </button>

              <button
                type="button"
                onClick={() => setMethodologyOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-medium bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 text-amber-200 transition-all duration-200 cursor-pointer"
              >
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="truncate">Info</span>
                <span className="hidden sm:inline">/ Method</span>
              </button>
            </div>
          </div>

          {/* Interactive Country Switcher Bar */}
          <div
            className="mt-3 pt-2.5 border-t border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar snap-x pb-0.5"
            role="tablist"
            aria-label="Select Country"
          >
            {COUNTRY_LIST.map((c) => {
              const isActive = c.key === countryKey;
              return (
                <button
                  key={c.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => switchCountry(c.key)}
                  className={`snap-start shrink-0 inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 min-h-[38px] rounded-xl text-xs sm:text-sm font-semibold border transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-amber-500/20 text-amber-200 border-amber-400/40 shadow-md shadow-amber-500/10'
                      : 'bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/[0.1] hover:text-white'
                  }`}
                >
                  <span className="text-base leading-none">{c.flag}</span>
                  <span>{c.name}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-medium ${
                      isActive ? 'bg-amber-400/20 text-amber-100' : 'bg-white/10 text-slate-400'
                    }`}
                  >
                    {c.data.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Dashboard Container */}
      <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-6 sm:space-y-8">
        {/* Hero National Overview Banner */}
        <section className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-br from-white/[0.07] via-white/[0.03] to-transparent border border-white/15 p-4 sm:p-8 backdrop-blur-2xl shadow-2xl shadow-black/40 overflow-hidden animate-fadeUp">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-5 sm:mb-7">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-emerald-300 text-[11px] sm:text-xs font-medium mb-2.5 sm:mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span>{country.badgeText}</span>
              </div>
              <div className="flex items-baseline gap-2.5 sm:gap-3 flex-wrap">
                <span className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white tabular-nums">
                  {formatNumber(animatedTotalPop)}
                </span>
                <span className="text-xs sm:text-base font-medium text-slate-400">
                  estimated residents (2026)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <div className="px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl bg-slate-900/60 border border-white/10 text-xs text-slate-300">
                <span className="text-slate-400">Dominant National Types:</span>
                <span className="font-semibold text-amber-200 ml-1">{dominantText}</span>
              </div>
            </div>
          </div>

          {/* Interactive National Stacked Distribution Bar */}
          <div className="space-y-2 mb-5 sm:mb-7">
            <div className="flex items-center justify-between text-[11px] sm:text-xs text-slate-400 flex-wrap gap-1.5">
              <span className="font-medium text-slate-300">
                National Fitzpatrick Spectrum (Tap a tile below to sort)
              </span>
              <span className="text-amber-300/90 font-medium">{barHint}</span>
            </div>
            <div className="relative h-7 w-full rounded-2xl overflow-hidden flex bg-slate-900/80 border border-white/15 shadow-inner p-0.5 gap-0.5">
              {FITZ_META.map((f, i) => {
                const pct = country.nationalPct[i];
                const abs = country.nationalAbs[i];
                return (
                  <div
                    key={f.id}
                    style={{ width: `${pct}%`, backgroundColor: f.color }}
                    className={`relative h-full first:rounded-l-xl last:rounded-r-xl transition-all duration-300 hover:brightness-110 hover:scale-y-110 cursor-pointer flex items-center justify-center overflow-hidden ${
                      pct < 1.2 ? 'min-w-[8px]' : ''
                    }`}
                    title={`${f.code} (${f.label}): ${pct}% • ${formatNumber(abs)}`}
                    onMouseEnter={() =>
                      setBarHint(
                        `${f.code} (${f.label}): ${pct.toFixed(1)}% • ${formatNumber(abs)} residents`
                      )
                    }
                    onMouseLeave={() => setBarHint('Hover segments for exact counts')}
                    onClick={() => sortByFitzpatrick(f.id)}
                  >
                    {pct >= 8 && (
                      <span
                        className={`text-[11px] font-bold ${
                          f.textDark ? 'text-slate-950' : 'text-white'
                        } drop-shadow-sm select-none`}
                      >
                        {f.short} • {pct.toFixed(1)}%
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 6 Glossy Fitzpatrick Type KPI Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {FITZ_META.map((f, i) => {
              const pct = country.nationalPct[i];
              const abs = country.nationalAbs[i];
              const isSelected = activeFitzHighlight === i;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => sortByFitzpatrick(f.id)}
                  className={`group relative text-left rounded-2xl p-3.5 border transition-all duration-300 cursor-pointer overflow-hidden ${
                    isSelected
                      ? 'bg-amber-500/15 border-amber-400/50 shadow-lg shadow-amber-500/15 -translate-y-0.5'
                      : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/10 hover:border-white/25 hover:-translate-y-0.5'
                  }`}
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/30 shadow-sm shrink-0"
                        style={{ backgroundColor: f.color }}
                      />
                      {f.code}
                    </span>
                    <span className="text-[10px] font-medium text-slate-400 truncate">
                      {f.label}
                    </span>
                  </div>
                  <div className="text-xl sm:text-2xl font-extrabold text-white tabular-nums tracking-tight">
                    {pct.toFixed(1)}%
                  </div>
                  <div className="text-xs font-medium text-amber-200/90 tabular-nums mt-0.5">
                    {formatCompact(abs)}
                  </div>
                  <div
                    className="text-[10px] text-slate-500 tabular-nums truncate"
                    title={formatNumber(abs)}
                  >
                    {formatNumber(abs)}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Regional Analytics & Distribution Charts */}
        <section
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeUp"
          style={{ animationDelay: '80ms' }}
        >
          <div className="lg:col-span-8 relative rounded-3xl bg-white/[0.04] border border-white/10 p-5 sm:p-6 backdrop-blur-xl shadow-xl overflow-hidden">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-white">
                  Regional Fitzpatrick Distribution
                </h2>
                <p className="text-xs text-slate-400">
                  Population-weighted phototype share across {country.name}&apos;s geographic zones
                </p>
              </div>
              <div className="inline-flex rounded-xl bg-slate-900/70 p-1 border border-white/10 self-start">
                <button
                  type="button"
                  onClick={() => setChartMode('pct')}
                  className={`px-3 py-1 rounded-lg text-xs transition cursor-pointer ${
                    chartMode === 'pct'
                      ? 'font-semibold bg-amber-500/20 text-amber-200 border border-amber-400/30'
                      : 'font-medium text-slate-400 hover:text-white'
                  }`}
                >
                  Percentage
                </button>
                <button
                  type="button"
                  onClick={() => setChartMode('abs')}
                  className={`px-3 py-1 rounded-lg text-xs transition cursor-pointer ${
                    chartMode === 'abs'
                      ? 'font-semibold bg-amber-500/20 text-amber-200 border border-amber-400/30'
                      : 'font-medium text-slate-400 hover:text-white'
                  }`}
                >
                  Population (M)
                </button>
              </div>
            </div>
            <RegionalChart country={country} chartMode={chartMode} />
          </div>

          <div className="lg:col-span-4 relative rounded-3xl bg-white/[0.04] border border-white/10 p-5 sm:p-6 backdrop-blur-xl shadow-xl overflow-hidden flex flex-col justify-between">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white mb-1">
                Fitzpatrick Scale Guide
              </h2>
              <p className="text-xs text-slate-400 mb-4">
                Clinical phototype classification by melanin &amp; UV reactivity
              </p>
              <div className="space-y-2.5">
                {FITZ_META.map((f) => (
                  <div
                    key={f.id}
                    className="flex items-center gap-3 p-2 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition"
                  >
                    <div
                      className={`w-7 h-7 rounded-xl border border-white/25 shadow-inner shrink-0 flex items-center justify-center text-[11px] font-extrabold ${
                        f.textDark ? 'text-slate-950' : 'text-white'
                      }`}
                      style={{ backgroundColor: f.color }}
                    >
                      {f.short}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">
                          {f.code} • {f.label}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 truncate">{f.uv}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-[11px] text-slate-500 mt-4 pt-3 border-t border-white/10 leading-relaxed">
              Note: Estimates synthesize 2026 demographic projections with South, Central &amp; East
              Asian dermatological phototype literature.
            </p>
          </div>
        </section>

        {/* Interactive Filter, Search, Sort & View Controls Bar */}
        <section className="sticky top-2 md:top-[138px] z-30 rounded-2xl bg-slate-900/85 border border-white/15 p-3 sm:p-4 backdrop-blur-2xl shadow-xl shadow-black/30">
          <div className="flex flex-col lg:flex-row gap-2.5 sm:gap-3.5 lg:items-center lg:justify-between">
            <div className="relative flex-1 lg:max-w-md">
              <svg
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={country.searchPlaceholder}
                className="w-full pl-10 pr-4 py-2.5 min-h-[42px] rounded-xl bg-white/[0.06] border border-white/10 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50 transition"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <select
                value={entityFilter}
                onChange={(e) => setEntityFilter(e.target.value)}
                className="flex-1 sm:flex-initial min-w-[120px] px-3 py-2 min-h-[40px] rounded-xl bg-slate-950/80 border border-white/10 text-xs sm:text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400/50 cursor-pointer"
              >
                <option value="all">All ({country.data.length})</option>
                {entityTypes.map(([typeName, count]) => (
                  <option key={typeName} value={typeName}>
                    {typeName} ({count})
                  </option>
                ))}
              </select>

              <select
                value={sort}
                onChange={(e) => handleSortChange(e.target.value as SortOption)}
                className="flex-1 sm:flex-initial min-w-[140px] px-3 py-2 min-h-[40px] rounded-xl bg-slate-950/80 border border-white/10 text-xs sm:text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400/50 cursor-pointer"
              >
                <option value="pop-desc">Sort: Pop. (High → Low)</option>
                <option value="pop-asc">Sort: Pop. (Low → High)</option>
                <option value="name-asc">Sort: Name (A → Z)</option>
                <option value="fitz-0">Highest Type I (%)</option>
                <option value="fitz-1">Highest Type II (%)</option>
                <option value="fitz-2">Highest Type III (%)</option>
                <option value="fitz-3">Highest Type IV (%)</option>
                <option value="fitz-4">Highest Type V (%)</option>
                <option value="fitz-5">Highest Type VI (%)</option>
              </select>

              <div className="inline-flex rounded-xl bg-slate-950/80 p-1 border border-white/10 shrink-0">
                <button
                  type="button"
                  title="Glossy Tiles View"
                  onClick={() => setView('grid')}
                  className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 transition cursor-pointer ${
                    view === 'grid'
                      ? 'font-semibold bg-amber-500/20 text-amber-200 border border-amber-400/30'
                      : 'font-medium text-slate-400 hover:text-white'
                  }`}
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                    />
                  </svg>
                  <span>Tiles</span>
                </button>
                <button
                  type="button"
                  title="Full Data Table View"
                  onClick={() => setView('table')}
                  className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 transition cursor-pointer ${
                    view === 'table'
                      ? 'font-semibold bg-amber-500/20 text-amber-200 border border-amber-400/30'
                      : 'font-medium text-slate-400 hover:text-white'
                  }`}
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  <span>Table</span>
                </button>
              </div>
            </div>
          </div>

          {/* Region Filter Pills */}
          <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-white/10 overflow-x-auto no-scrollbar snap-x pb-0.5">
            {['All', ...country.regions].map((reg) => {
              const isActive = region === reg;
              const count =
                reg === 'All'
                  ? country.data.length
                  : country.data.filter((d) => d.region === reg).length;
              return (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setRegion(reg)}
                  className={`snap-start shrink-0 px-3 py-1.5 min-h-[34px] rounded-xl text-xs font-medium border transition cursor-pointer ${
                    isActive
                      ? 'bg-amber-500/20 text-amber-200 border-amber-400/40 font-semibold'
                      : 'bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/[0.1] hover:text-white'
                  }`}
                >
                  {reg} <span className="opacity-60 ml-0.5">({count})</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Results Summary Strip */}
        <div className="flex items-center justify-between text-xs sm:text-sm text-slate-400 px-1 flex-wrap gap-2">
          <span>
            Showing {filteredData.length} of {country.data.length} {country.unitPlural} in{' '}
            {country.name}
          </span>
          <span className="font-medium text-slate-300 tabular-nums">
            Combined: {formatNumber(filteredPop)} ({shareOfCountry}%)
          </span>
        </div>

        {/* Empty State vs Grid vs Table */}
        {filteredData.length === 0 ? (
          <div className="text-center py-16 rounded-3xl bg-white/[0.03] border border-white/10">
            <p className="text-lg font-semibold text-white mb-1">No matching divisions found</p>
            <p className="text-sm text-slate-400 mb-4">
              Try clearing your search query or switching region filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/30 text-amber-200 text-sm font-medium transition cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : view === 'grid' ? (
          <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
            {filteredData.map((item, idx) => {
              const domMeta = FITZ_META[item.domIdx];
              return (
                <article
                  key={item.id}
                  onClick={() => setDetailDivision(item)}
                  className="group relative rounded-2xl sm:rounded-3xl bg-gradient-to-br from-white/[0.07] via-white/[0.03] to-transparent border border-white/10 hover:border-amber-400/40 p-4 sm:p-5 backdrop-blur-xl shadow-xl hover:shadow-2xl hover:shadow-amber-950/30 transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden animate-fadeUp"
                  style={{ animationDelay: `${Math.min(idx * 25, 300)}ms` }}
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:via-amber-300/60 transition" />

                  <div className="flex items-start justify-between gap-3 mb-3.5">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap mb-1">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/[0.08] text-slate-300 border border-white/10">
                          {item.region}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-500/10 text-amber-300/90 border border-amber-400/20">
                          {item.type}
                        </span>
                      </div>
                      <h3
                        className="text-base sm:text-lg font-bold text-white group-hover:text-amber-200 transition truncate"
                        title={item.name}
                      >
                        {item.name}
                      </h3>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-base sm:text-lg font-extrabold text-white tabular-nums">
                        {formatCompact(item.pop)}
                      </div>
                      <div className="text-[10px] text-slate-400 tabular-nums">
                        {formatNumber(item.pop)}
                      </div>
                    </div>
                  </div>

                  {/* Mini Stacked Spectrum Bar */}
                  <div className="h-3 w-full rounded-full overflow-hidden flex bg-slate-950/80 border border-white/10 mb-4 p-[1px] gap-[1px]">
                    {item.fitz.map((pct, i) => (
                      <div
                        key={i}
                        style={{ width: `${pct}%`, backgroundColor: FITZ_META[i].color }}
                        className={`h-full first:rounded-l-full last:rounded-r-full transition-opacity ${
                          highlightIdx !== null && highlightIdx !== i ? 'opacity-30' : 'opacity-100'
                        }`}
                        title={`${FITZ_META[i].code}: ${pct}% (${formatNumber(item.abs[i])})`}
                      />
                    ))}
                  </div>

                  {/* 6-Type Breakdown Mini Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3.5">
                    {FITZ_META.map((f, i) => {
                      const isDom = i === item.domIdx;
                      const isHL = highlightIdx === i;
                      return (
                        <div
                          key={f.id}
                          className={`rounded-xl px-2.5 py-2 border transition ${
                            isHL
                              ? 'bg-amber-500/20 border-amber-400/50'
                              : isDom
                                ? 'bg-white/[0.07] border-white/20'
                                : 'bg-slate-950/40 border-white/[0.06]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 mb-0.5">
                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-300">
                              <span
                                className="w-2 h-2 rounded-full shrink-0"
                                style={{ backgroundColor: f.color }}
                              />
                              T-{f.short}
                            </span>
                            <span className="text-[11px] font-bold text-white tabular-nums">
                              {item.fitz[i].toFixed(1)}%
                            </span>
                          </div>
                          <div
                            className="text-[10px] text-slate-400 tabular-nums truncate"
                            title={formatNumber(item.abs[i])}
                          >
                            {formatCompact(item.abs[i])}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-2.5 border-t border-white/10 text-[11px]">
                    <span className="text-slate-400">
                      Dominant: <strong className="text-amber-200">{domMeta.code}</strong> (
                      {item.fitz[item.domIdx].toFixed(1)}%)
                    </span>
                    <span className="inline-flex items-center gap-1 text-amber-300/90 font-semibold group-hover:translate-x-0.5 transition">
                      Inspect
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </article>
              );
            })}
          </section>
        ) : (
          <section className="rounded-2xl sm:rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden">
            <div className="sm:hidden px-3.5 py-2 border-b border-white/10 text-[11px] text-amber-300/90 bg-slate-900/60 flex items-center justify-between">
              <span>← Swipe table horizontally to compare Types I–VI →</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[920px]">
                <thead>
                  <tr className="border-b border-white/10 bg-slate-900/70 text-[11px] uppercase tracking-wider text-slate-400">
                    <th className="sticky left-0 z-10 bg-slate-900/95 backdrop-blur-md py-3.5 px-3.5 sm:px-4 font-semibold border-r border-white/10 sm:border-r-0">
                      {country.unitLabel}
                    </th>
                    <th className="py-3.5 px-3 font-semibold text-right">2026 Pop.</th>
                    {FITZ_META.map((f, i) => (
                      <th key={f.id} className="py-3.5 px-3 font-semibold text-right">
                        <span
                          className={`inline-block w-2 h-2 rounded-full mr-1 bg-fitz${i + 1}`}
                          style={{ backgroundColor: f.color }}
                        />
                        {f.code}
                      </th>
                    ))}
                    <th className="py-3.5 px-4 font-semibold text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm">
                  {filteredData.map((item) => (
                    <tr key={item.id} className="hover:bg-white/[0.04] transition">
                      <td className="sticky left-0 z-10 bg-slate-950/95 backdrop-blur-md py-3 px-3.5 sm:px-4 border-r border-white/10 sm:border-r-0 max-w-[160px] sm:max-w-none">
                        <div className="font-semibold text-white truncate">{item.name}</div>
                        <div className="text-[11px] text-slate-400 truncate">
                          {item.region} • {item.type}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-right font-bold text-white tabular-nums">
                        <div>{formatCompact(item.pop)}</div>
                        <div className="text-[10px] font-normal text-slate-400">
                          {formatNumber(item.pop)}
                        </div>
                      </td>
                      {FITZ_META.map((f, i) => (
                        <td
                          key={f.id}
                          className={`py-3 px-3 text-right tabular-nums ${
                            i === item.domIdx ? 'bg-amber-500/10' : ''
                          }`}
                        >
                          <div
                            className={`font-semibold ${
                              i === item.domIdx ? 'text-amber-200' : 'text-slate-200'
                            }`}
                          >
                            {item.fitz[i].toFixed(1)}%
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {formatCompact(item.abs[i])}
                          </div>
                        </td>
                      ))}
                      <td className="py-3 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => setDetailDivision(item)}
                          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-amber-500/15 hover:bg-amber-500/30 border border-amber-400/30 text-amber-200 transition cursor-pointer"
                        >
                          Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-8 border-t border-white/10 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>Asia Fitzpatrick Phototype Atlas • 2026 Demographic &amp; Dermatological Estimate Model</p>
        <p>
          For educational, dermatological research &amp; visualization purposes only. Not official
          national census data.
        </p>
      </footer>

      {/* Modals */}
      <DetailModal division={detailDivision} onClose={() => setDetailDivision(null)} />
      <CompareModal
        open={compareOpen}
        comparePair={comparePair}
        onChangePair={setComparePair}
        onClose={() => setCompareOpen(false)}
      />
      <MethodologyModal open={methodologyOpen} onClose={() => setMethodologyOpen(false)} />

      {/* Floating Toast Notifications */}
      <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 z-50 flex flex-col items-center sm:items-end gap-2 pointer-events-none">
        {toasts.map((toast) => {
          const accent =
            toast.type === 'success'
              ? 'border-emerald-400/40 bg-slate-900/95 text-emerald-200'
              : 'border-amber-400/40 bg-slate-900/95 text-amber-100';
          return (
            <div
              key={toast.id}
              className={`pointer-events-auto px-4 py-2.5 rounded-2xl border ${accent} backdrop-blur-xl shadow-2xl text-xs sm:text-sm font-medium animate-scaleIn`}
            >
              {toast.message}
            </div>
          );
        })}
      </div>
    </>
  );
}
