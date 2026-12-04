'use client';

import Chart from 'chart.js/auto';
import { useEffect, useRef } from 'react';
import { COUNTRIES, FITZ_META } from '@/data/fitzpatrick';
import type { EnrichedDivision } from '@/types/fitzpatrick';
import { formatCompact, formatNumber } from '@/utils/format';

interface DetailModalProps {
  division: EnrichedDivision | null;
  onClose: () => void;
}

export function DetailModal({ division, onClose }: DetailModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (!division) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    chartRef.current?.destroy();
    chartRef.current = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: FITZ_META.map((f) => `${f.code} (${f.label})`),
        datasets: [
          {
            data: division.fitz,
            backgroundColor: FITZ_META.map((f) => f.color),
            borderColor: '#0f172a',
            borderWidth: 2,
            hoverOffset: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '62%',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            titleColor: '#fff',
            bodyColor: '#e2e8f0',
            callbacks: {
              label: (context) => {
                const i = context.dataIndex;
                return ` ${division.fitz[i].toFixed(1)}% (${formatCompact(division.abs[i])})`;
              },
            },
          },
        },
      },
    });

    return () => {
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  }, [division]);

  if (!division) return null;

  const country = COUNTRIES[division.countryKey];
  const dom = FITZ_META[division.domIdx];
  const countryShare = ((division.pop / country.totalPop) * 100).toFixed(2);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-3xl max-h-[92dvh] overflow-y-auto overscroll-contain rounded-2xl sm:rounded-3xl bg-slate-900/95 border border-white/15 shadow-2xl p-4 sm:p-8 animate-scaleIn">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/40 to-transparent" />

        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-400/25">
                {division.countryFlag} {division.countryName} • {division.region}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/10 text-slate-300">
                {division.type}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {division.name}
            </h3>
            <p className="text-sm text-slate-400 mt-0.5 tabular-nums">
              Projected 2026 Population: {formatNumber(division.pop)} ({formatCompact(division.pop)})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.15] text-slate-300 hover:text-white transition cursor-pointer"
            aria-label="Close modal"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 mb-5 sm:mb-6">
          <div className="md:col-span-5 flex items-center justify-center bg-white/[0.03] rounded-2xl border border-white/10 p-3 sm:p-4">
            <div className="relative w-44 h-44 sm:w-52 sm:h-52">
              <canvas ref={canvasRef} />
            </div>
          </div>
          <div className="md:col-span-7 flex flex-col justify-between bg-white/[0.03] rounded-2xl border border-white/10 p-4 sm:p-5 space-y-4">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">
                Regional Phototype Profile
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">{division.notes}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10">
              <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
                <p className="text-[11px] text-slate-400">Dominant Phototype</p>
                <p className="text-base font-bold text-white mt-0.5">
                  {dom.code} ({division.fitz[division.domIdx].toFixed(1)}%)
                </p>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
                <p className="text-[11px] text-slate-400">Share of {country.name}&apos;s Pop.</p>
                <p className="text-base font-bold text-amber-300 mt-0.5 tabular-nums">
                  {countryShare}%
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white/[0.03] border border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-slate-950/60 text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-400">
                  <th className="py-2.5 sm:py-3 px-2.5 sm:px-4">Type</th>
                  <th className="py-2.5 sm:py-3 px-2 sm:px-3 text-right">Share</th>
                  <th className="py-2.5 sm:py-3 px-2 sm:px-3 text-right">Est. Pop.</th>
                  <th className="py-2.5 sm:py-3 px-2.5 sm:px-4 text-right">vs. Avg</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm">
                {FITZ_META.map((f, i) => {
                  const diff = Number((division.fitz[i] - country.nationalPct[i]).toFixed(1));
                  const sign = diff > 0 ? '+' : '';
                  const diffClass =
                    diff > 0 ? 'text-emerald-400' : diff < 0 ? 'text-rose-400' : 'text-slate-400';
                  return (
                    <tr key={f.id} className="hover:bg-white/[0.03]">
                      <td className="py-2.5 px-2.5 sm:px-4">
                        <div className="flex items-center gap-2 sm:gap-2.5">
                          <span
                            className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border border-white/25 shrink-0"
                            style={{ backgroundColor: f.color }}
                          />
                          <div>
                            <div className="font-semibold text-white">{f.code}</div>
                            <div className="text-[10px] sm:text-[11px] text-slate-400">{f.label}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-2.5 px-2 sm:px-3 text-right font-bold text-white tabular-nums">
                        {division.fitz[i].toFixed(1)}%
                      </td>
                      <td className="py-2.5 px-2 sm:px-3 text-right text-slate-200 tabular-nums">
                        <span className="sm:hidden">{formatCompact(division.abs[i])}</span>
                        <span className="hidden sm:inline">{formatNumber(division.abs[i])}</span>
                      </td>
                      <td className={`py-2.5 px-2.5 sm:px-4 text-right font-semibold tabular-nums ${diffClass}`}>
                        {sign}
                        {diff.toFixed(1)} pp
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
