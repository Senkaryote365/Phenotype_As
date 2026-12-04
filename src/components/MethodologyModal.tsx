'use client';

interface MethodologyModalProps {
  open: boolean;
  onClose: () => void;
}

export function MethodologyModal({ open, onClose }: MethodologyModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto overscroll-contain rounded-2xl sm:rounded-3xl bg-slate-900/95 border border-white/15 shadow-2xl p-4 sm:p-8 animate-scaleIn">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h3 className="text-xl font-extrabold text-white">Methodology &amp; Data Disclaimer</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.15] text-slate-300 hover:text-white transition cursor-pointer"
            aria-label="Close methodology"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/25 text-amber-100 text-xs sm:text-sm">
            <strong>Important Notice:</strong> Official national censuses in India, Pakistan,
            Afghanistan, Bangladesh, China, Indonesia, Thailand, and Sri Lanka do not collect skin
            tone or Fitzpatrick phototype counts. All Fitzpatrick percentages and derived population
            counts in this dashboard are <strong>statistical estimates</strong> constructed for
            educational, dermatological planning, and visual analytics purposes.
          </div>
          <div>
            <h4 className="font-semibold text-white mb-1">1. 2026 Population Projections</h4>
            <p className="text-slate-400">
              Sub-national population totals are projected for 2026 using UN World Population
              Prospects trajectories, national statistical bureaus (NCP India, PBS Pakistan, BBS
              Bangladesh, NSIA Afghanistan, NBS China, BPS Indonesia, NSO Thailand, DCS Sri Lanka),
              and provincial growth patterns.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-1">
              2. Regional Fitzpatrick Skin Type Modeling
            </h4>
            <p className="text-slate-400">
              Estimates draw on regional dermatological photobiology literature across South Asia
              &amp; Sri Lanka (predominantly Types IV &amp; V, with higher Type III in northern
              highlands), Afghanistan &amp; northwestern Pakistan (Types III &amp; IV with elevated
              Type II in high-altitude provinces), China (Types III &amp; IV with higher Type II in
              the northeast), Thailand (Types III &amp; IV in the north/central shifting toward IV–V
              in the south), and Indonesia (predominantly Type IV across western/central islands
              shifting toward Types V &amp; VI in eastern Nusa Tenggara, Maluku, and Papua).
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-1">3. Rounding &amp; Precision</h4>
            <p className="text-slate-400">
              Percentages for every administrative unit sum strictly to 100.0%. Absolute population
              figures are computed from each unit&apos;s total and reconciled via dominant-category
              remainder adjustment so Types I–VI sum exactly to the projected 2026 population.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
