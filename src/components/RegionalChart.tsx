'use client';

import Chart from 'chart.js/auto';
import { useEffect, useRef } from 'react';
import { FITZ_META } from '@/data/fitzpatrick';
import type { ChartMode, EnrichedCountry } from '@/types/fitzpatrick';

interface RegionalChartProps {
  country: EnrichedCountry;
  chartMode: ChartMode;
}

export function RegionalChart({ country, chartMode }: RegionalChartProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const regionTotals = country.regions.map((reg) => {
      const items = country.data.filter((d) => d.region === reg);
      const totalPop = items.reduce((s, d) => s + d.pop, 0);
      const abs = ([0, 1, 2, 3, 4, 5] as const).map((i) =>
        items.reduce((s, d) => s + d.abs[i], 0)
      );
      const pct = abs.map((v) =>
        totalPop > 0 ? Number(((v / totalPop) * 100).toFixed(1)) : 0
      );
      return { reg, abs, pct };
    });

    const datasets = FITZ_META.map((f, i) => ({
      label: `${f.code} (${f.label})`,
      data: regionTotals.map((r) =>
        chartMode === 'pct' ? r.pct[i] : Number((r.abs[i] / 1e6).toFixed(2))
      ),
      backgroundColor: f.color,
      borderColor: 'rgba(15, 23, 42, 0.7)',
      borderWidth: 1,
      borderRadius: 4,
    }));

    const isMobile = window.innerWidth < 640;

    chartRef.current?.destroy();
    chartRef.current = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: country.regions,
        datasets,
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: '#cbd5e1',
              boxWidth: isMobile ? 8 : 10,
              boxHeight: isMobile ? 8 : 10,
              padding: isMobile ? 8 : 12,
              usePointStyle: true,
              pointStyle: 'circle',
              font: { family: 'Inter', size: isMobile ? 10 : 11 },
            },
          },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            titleColor: '#f8fafc',
            bodyColor: '#e2e8f0',
            borderColor: 'rgba(255,255,255,0.15)',
            borderWidth: 1,
            padding: 10,
            callbacks: {
              label: (context) => {
                const val = context.parsed.y ?? 0;
                return chartMode === 'pct'
                  ? ` ${context.dataset.label}: ${val.toFixed(1)}%`
                  : ` ${context.dataset.label}: ${val.toFixed(2)}M`;
              },
            },
          },
        },
        scales: {
          x: {
            stacked: true,
            grid: { display: false },
            ticks: {
              color: '#94a3b8',
              autoSkip: false,
              maxRotation: isMobile ? 35 : 0,
              minRotation: 0,
              font: { family: 'Inter', size: isMobile ? 10 : 11, weight: 500 },
            },
          },
          y: {
            stacked: true,
            max: chartMode === 'pct' ? 100 : undefined,
            grid: { color: 'rgba(255,255,255,0.06)' },
            ticks: {
              color: '#94a3b8',
              font: { family: 'Inter', size: isMobile ? 10 : 11 },
              callback: (v) => (chartMode === 'pct' ? `${v}%` : `${v}M`),
            },
          },
        },
      },
    });

    return () => {
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  }, [country, chartMode]);

  return (
    <div className="relative h-72 sm:h-80 w-full">
      <canvas ref={canvasRef} />
    </div>
  );
}
