'use client';

import Chart from 'chart.js/auto';
import { useEffect, useRef } from 'react';
import { ALL_ENTITIES, COUNTRY_LIST, FITZ_META } from '@/data/fitzpatrick';
import { formatCompact } from '@/utils/format';

interface CompareModalProps {
  open: boolean;
  comparePair: [number, number];
  onChangePair: (pair: [number, number]) => void;
  onClose: () => void;
}

export function CompareModal({ open, comparePair, onChangePair, onClose }: CompareModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);

  const entityA = ALL_ENTITIES.find((e) => e.id === comparePair[0]) ?? ALL_ENTITIES[0];
  const entityB = ALL_ENTITIES.find((e) => e.id === comparePair[1]) ?? ALL_ENTITIES[1];

  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    chartRef.current?.destroy();
    chartRef.current = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: FITZ_META.map((f) => f.code),
        datasets: [
          {
            label: `${entityA.name} (${entityA.countryName})`,
            data: entityA.fitz,
            backgroundColor: 'rgba(245, 158, 11, 0.85)',
            borderColor: 'rgba(251, 191, 36, 1)',
            borderWidth: 1,
            borderRadius: 6,
          },
          {
            label: `${entityB.name} (${entityB.countryName})`,
            data: entityB.fitz,
            backgroundColor: 'rgba(99, 102, 241, 0.85)',
            borderColor: 'rgba(129, 140, 248, 1)',
            borderWidth: 1,
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: { color: '#e2e8f0', font: { family: 'Inter', size: 12 } },
          },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            callbacks: {
              label: (context) =>
                ` ${context.dataset.label}: ${(context.parsed.y ?? 0).toFixed(1)}%`,
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#cbd5e1', font: { family: 'Inter', size: 11 } },
          },
          y: {
            grid: { color: 'rgba(255,255,255,0.06)' },
            ticks: {
              color: '#94a3b8',
              callback: (v) => `${v}%`,
            },
          },
        },
      },
    });

    return () => {
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  }, [open, entityA, entityB]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl max-h-[92dvh] overflow-y-auto overscroll-contain rounded-2xl sm:rounded-3xl bg-slate-900/95 border border-white/15 shadow-2xl p-4 sm:p-8 animate-scaleIn">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Cross-Region Phototype Comparison
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Compare any two states or provinces side by side — within or across countries
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.15] text-slate-300 hover:text-white transition cursor-pointer"
            aria-label="Close comparison"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-400/25">
            <label
              htmlFor="compareSelectA"
              className="block text-[11px] font-semibold uppercase tracking-wider text-amber-300 mb-1.5"
            >
              Region / Province A
            </label>
            <select
              id="compareSelectA"
              value={entityA.id}
              onChange={(e) => onChangePair([Number(e.target.value), entityB.id])}
              className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400/50"
            >
              {COUNTRY_LIST.map((c) => (
                <optgroup key={c.key} label={`${c.flag} ${c.name}`}>
                  {c.data.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({c.name})
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
          <div className="p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-400/25">
            <label
              htmlFor="compareSelectB"
              className="block text-[11px] font-semibold uppercase tracking-wider text-indigo-300 mb-1.5"
            >
              Region / Province B
            </label>
            <select
              id="compareSelectB"
              value={entityB.id}
              onChange={(e) => onChangePair([entityA.id, Number(e.target.value)])}
              className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
            >
              {COUNTRY_LIST.map((c) => (
                <optgroup key={c.key} label={`${c.flag} ${c.name}`}>
                  {c.data.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({c.name})
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
        </div>

        <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3 sm:p-4 mb-5 sm:mb-6">
          <div className="relative h-60 sm:h-64 w-full">
            <canvas ref={canvasRef} />
          </div>
        </div>

        <div className="rounded-2xl bg-white/[0.03] border border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-slate-950/60 text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-400">
                  <th className="py-2.5 sm:py-3 px-2.5 sm:px-4">Type</th>
                  <th className="py-2.5 sm:py-3 px-2 sm:px-4 text-right text-amber-300 max-w-[100px] sm:max-w-none truncate">
                    {entityA.countryFlag} {entityA.name}
                  </th>
                  <th className="py-2.5 sm:py-3 px-2 sm:px-4 text-right text-indigo-300 max-w-[100px] sm:max-w-none truncate">
                    {entityB.countryFlag} {entityB.name}
                  </th>
                  <th className="py-2.5 sm:py-3 px-2.5 sm:px-4 text-right">Diff</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {FITZ_META.map((f, i) => {
                  const diffPct = Number((entityA.fitz[i] - entityB.fitz[i]).toFixed(1));
                  const sign = diffPct > 0 ? '+' : '';
                  const diffColor =
                    diffPct > 0
                      ? 'text-amber-300'
                      : diffPct < 0
                        ? 'text-indigo-300'
                        : 'text-slate-400';
                  return (
                    <tr key={f.id} className="hover:bg-white/[0.03]">
                      <td className="py-2.5 px-2.5 sm:px-4">
                        <span className="inline-flex items-center gap-1.5 sm:gap-2 font-semibold text-white">
                          <span
                            className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border border-white/25 shrink-0"
                            style={{ backgroundColor: f.color }}
                          />
                          {f.code}{' '}
                          <span className="text-slate-400 font-normal text-[11px] hidden sm:inline">
                            ({f.label})
                          </span>
                        </span>
                      </td>
                      <td className="py-2.5 px-2 sm:px-4 text-right tabular-nums">
                        <div className="font-bold text-white">{entityA.fitz[i].toFixed(1)}%</div>
                        <div className="text-[10px] sm:text-[11px] text-slate-400">{formatCompact(entityA.abs[i])}</div>
                      </td>
                      <td className="py-2.5 px-2 sm:px-4 text-right tabular-nums">
                        <div className="font-bold text-white">{entityB.fitz[i].toFixed(1)}%</div>
                        <div className="text-[10px] sm:text-[11px] text-slate-400">{formatCompact(entityB.abs[i])}</div>
                      </td>
                      <td className={`py-2.5 px-2.5 sm:px-4 text-right font-bold tabular-nums ${diffColor}`}>
                        {sign}
                        {diffPct.toFixed(1)} pp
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
