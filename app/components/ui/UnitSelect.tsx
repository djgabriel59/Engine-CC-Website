import type { UnitSystem } from "@/lib/convert";

export const LENGTH_UNIT: Record<UnitSystem, string> = {
  metric: "mm",
  imperial: "in",
};

export default function UnitSelect({
  value,
  onChange,
}: {
  value: UnitSystem;
  onChange: (system: UnitSystem) => void;
}) {
  return (
    <div className="mb-5">
      <label
        htmlFor="unit-system"
        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
      >
        Units
      </label>
      <select
        id="unit-system"
        value={value}
        onChange={(e) => onChange(e.target.value as UnitSystem)}
        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
      >
        <option value="metric">Metric (mm)</option>
        <option value="imperial">Imperial (in)</option>
      </select>
    </div>
  );
}
