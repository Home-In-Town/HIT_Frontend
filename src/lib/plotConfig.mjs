// Plot/land projects never carry BHK, carpet area or floors. Stored plots can
// still hold 3/4 BHK until the backend migration runs, and the dashboards print
// those fields; so blank them at the one mapper every view reads from.
import { isPlotFamily } from './propertySchema.mjs';

export function planConfigFields(raw, { bhkOptions, carpetAreaRange, floorRange }) {
  if (isPlotFamily({ propertyType: raw?.propertyType, projectType: raw?.projectType || raw?.type })) {
    return { bhkOptions: [], carpetAreaRange: '', floorRange: '' };
  }
  return { bhkOptions, carpetAreaRange, floorRange };
}
