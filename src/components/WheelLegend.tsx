import { RING_COLORS, RING_LABELS } from "@/lib/wheel";

export default function WheelLegend() {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-sm text-gray-500">
      {RING_LABELS.map((label, i) => (
        <div key={label} className="flex items-center gap-2">
          <span
            aria-hidden
            className="w-4 h-4 rounded"
            style={{ backgroundColor: RING_COLORS[i] }}
          />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
