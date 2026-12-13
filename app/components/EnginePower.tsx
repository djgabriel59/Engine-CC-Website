"use client";

import { useState } from "react";
import { formatSignificant, hpToKw, kwToHp, parsePositive } from "@/lib/convert";
import Button from "./ui/Button";
import CalculatorShell from "./ui/CalculatorShell";
import Field from "./ui/Field";

export default function EnginePower({ title }: { title: string }) {
  const [hpToKwMode, setHpToKwMode] = useState(true);
  const [input, setInput] = useState("");

  const parsed = parsePositive(input);
  const output =
    parsed === null
      ? ""
      : String(
          parseFloat(
            (hpToKwMode ? hpToKw(parsed) : kwToHp(parsed)).toPrecision(4)
          )
        );

  return (
    <CalculatorShell title={title}>
      <Field
        label={hpToKwMode ? "Horsepower" : "Kilowatts"}
        unit={hpToKwMode ? "hp" : "kW"}
        value={input}
        onChange={setInput}
      />
      <Field
        label={hpToKwMode ? "Kilowatts" : "Horsepower"}
        unit={hpToKwMode ? "kW" : "hp"}
        value={output}
        readOnly
      />
      <Button
        onClick={() => {
          setHpToKwMode((m) => !m);
          setInput(output);
        }}
      >
        Swap
      </Button>
      {parsed !== null && (
        <p className="pt-5 text-sm text-gray-500 dark:text-gray-400">
          {formatSignificant(parsed)} {hpToKwMode ? "hp" : "kW"} ={" "}
          {formatSignificant(Number(output))} {hpToKwMode ? "kW" : "hp"}
        </p>
      )}
    </CalculatorShell>
  );
}
