import { useId } from "react";

/** Value reported to the parent when the browser holds unparseable input (e.g. "-" or "1e"). */
export const INVALID_INPUT = "NaN";

type FieldProps = {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  unit?: string;
  readOnly?: boolean;
  placeholder?: string;
  step?: string;
  allowNegative?: boolean;
};

export default function Field({
  label,
  value,
  onChange,
  unit,
  readOnly = false,
  placeholder,
  step = "any",
  allowNegative = false,
}: FieldProps) {
  const id = useId();
  return (
    <div className="mb-5">
      <label
        htmlFor={id}
        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
      >
        {label}
        {unit && <span className="text-gray-500 dark:text-gray-400"> ({unit})</span>}
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        step={step}
        min={allowNegative ? undefined : "0"}
        value={value === INVALID_INPUT ? "" : value}
        placeholder={placeholder}
        readOnly={readOnly}
        onChange={(e) =>
          onChange?.(e.target.validity.badInput ? INVALID_INPUT : e.target.value)
        }
        className={`border text-sm rounded-lg block w-full p-2.5 focus:ring-blue-500 focus:border-blue-500 border-gray-300 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 ${
          readOnly
            ? "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200"
            : "bg-gray-50 text-gray-900 dark:bg-gray-700"
        }`}
      />
    </div>
  );
}
