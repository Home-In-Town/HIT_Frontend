'use client';
// Plot booking status for the project / property view, taken only from the plot-map layout (the layout map is the
// one source for plots). Previous behaviour: DesktopVisit drew a hard-coded "8 vacant / 20 total, 60% sold" block
// for plots too. Renders nothing when the project has no published plot map (404, flag off, network error).
import { useEffect, useState } from 'react';
import { getPlotMap } from '@/lib/plotmapPublic';
import { plotStatusCounts } from '@/lib/plotStatusCounts.mjs';

export default function PlotStatusSummary({ slug, className = '' }: { slug?: string | null; className?: string }) {
  const [counts, setCounts] = useState<ReturnType<typeof plotStatusCounts>>(null);

  useEffect(() => {
    if (!slug) return;
    let alive = true;
    getPlotMap(slug).then((r) => {
      if (alive) setCounts(r.kind === 'ok' ? plotStatusCounts(r.payload) : null);
    });
    return () => { alive = false; };
  }, [slug]);

  if (!counts) return null;
  const soldPct = counts.total ? Math.round(((counts.total - counts.available) / counts.total) * 100) : 0;
  return (
    <div id="booking-status" className={`rounded-xl bg-white p-4 shadow-sm ${className}`}>
      <p className="mb-3 text-sm font-semibold text-gray-900">Plot Booking Status</p>
      <div className="space-y-3 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Plots</span>
          <span className="font-medium text-gray-800">{counts.available} available / {counts.total} total</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Booked</span>
          <span className="font-medium text-gray-800">{counts.total - counts.available}</span>
        </div>
        <div>
          <div className="flex justify-between mb-1 text-gray-600"><span>Booking Progress</span><span>{soldPct}% booked</span></div>
          <div className="h-2 w-full rounded-full bg-gray-200 overflow-hidden">
            <div className="h-full bg-[#3E5F16]" style={{ width: `${soldPct}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}