"use client";

import { useState } from "react";
import {
  calcDisplacement,
  formatNumber,
  parseCount,
  parsePositive,
  type UnitSystem,
} from "@/lib/convert";
import CalculatorShell from "./ui/CalculatorShell";
import Field from "./ui/Field";
import UnitSelect, { LENGTH_UNIT } from "./ui/UnitSelect";

export default function EngineDisplacement({ title }: { title: string }) {
  const [system, setSystem] = useState<UnitSystem>("metric");
  const [bore, setBore] = useState("");
  const [stroke, setStroke] = useState("");
  const [cylinders, setCylinders] = useState("1");

  const boreValue = parsePositive(bore);
  const strokeValue = parsePositive(stroke);
  const cylinderCount = parseCount(cylinders);
  const perCylinder =
    boreValue && strokeValue
      ? calcDisplacement(boreValue, strokeValue, system)
      : null;
  const total =
    perCylinder && cylinderCount
      ? {
          cc: perCylinder.cc * cylinderCount,
          cubicInches: perCylinder.cubicInches * cylinderCount,
        }
      : null;

  const changeSystem = (next: UnitSystem) => {
    setSystem(next);
    setBore("");
    setStroke("");
  };

  return (
    <CalculatorShell title={title}>
      <UnitSelect value={system} onChange={changeSystem} />
      <Field
        label="Bore"
        unit={LENGTH_UNIT[system]}
        value={bore}
        onChange={setBore}
      />
      <Field
        label="Stroke"
        unit={LENGTH_UNIT[system]}
        value={stroke}
        onChange={setStroke}
      />
      <Field
        label="Cylinders"
        value={cylinders}
        onChange={setCylinders}
        step="1"
      />
      <div
        aria-live="polite"
        className="pt-2 text-gray-900 dark:text-white font-bold"
      >
        {total && perCylinder ? (
          <>
            <div>Total: {formatNumber(total.cc, 0)} cc</div>
            <div>{formatNumber(total.cubicInches, 1)} cu in</div>
            {cylinderCount! > 1 && (
              <div className="pt-2 text-sm font-normal text-gray-500 dark:text-gray-400">
                {formatNumber(perCylinder.cc, 1)} cc per cylinder
              </div>
            )}
          </>
        ) : (
          <span className="font-normal text-gray-500 dark:text-gray-400">
            Enter bore, stroke and a whole number of cylinders to see the
            displacement.
          </span>
        )}
      </div>
    </CalculatorShell>
  );
}
