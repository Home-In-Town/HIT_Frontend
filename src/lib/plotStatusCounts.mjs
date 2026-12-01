// Available / total plot counts from the public plot-map payload. Public viewers only see available vs booked
// (sold / on-hold arrive as booked), so total = available + booked. Returns null when there is no plot to count.
export function plotStatusCounts(payload) {
  if (!payload) return null;
  const c = payload.counts;
  if (c && Number.isFinite(c.plots) && c.plots > 0) {
    const available = Number.isFinite(c.available) ? c.available : 0;
    return { total: c.plots, available: Math.min(available, c.plots) };
  }
  const plots = Array.isArray(payload.plots) ? payload.plots.filter((p) => p && p.kind === 'plot') : [];
  if (!plots.length) return null;
  return { total: plots.length, available: plots.filter((p) => p.status === 'available').length };
}