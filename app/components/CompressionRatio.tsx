"use client";

import { useState } from "react";
import {
  calcCompressionRatio,
  formatNumber,
  parseNonNegative,
  parsePositive,
  parseSigned,
  type UnitSystem,
} from "@/lib/convert";
import CalculatorShell from "./ui/CalculatorShell";
import Field from "./ui/Field";
import UnitSelect, { LENGTH_UNIT } from "./ui/UnitSelect";

export default function CompressionRatio({ title }: { title: string }) {
  const [system, setSystem] = useState<UnitSystem>("metric");
  const [bore, setBore] = useState("");
  const [stroke, setStroke] = useState("");
  const [chamber, setChamber] = useState("");
  const [gasket, setGasket] = useState("");
  const [deck, setDeck] = useState("");
  const [dish, setDish] = useState("");
  const [dome, setDome] = useState("");

  const boreValue = parsePositive(bore);
  const strokeValue = parsePositive(stroke);
  const chamberValue = parsePositive(chamber);
  const gasketValue = parseNonNegative(gasket);
  const deckValue = parseSigned(deck);
  const dishValue = parseNonNegative(dish);
  const domeValue = parseNonNegative(dome);

  const requiredValid =
    boreValue !== null && strokeValue !== null && chamberValue !== null;
  const invalidOptional = [
    gasketValue === null && "head gasket thickness",
    deckValue === null && "deck height",
    dishValue === null && "piston dish volume",
    domeValue === null && "piston dome volume",
  ].filter((name): name is string => Boolean(name));
  const inputsValid =
    boreValue !== null &&
    strokeValue !== null &&
    chamberValue !== null &&
    gasketValue !== null &&
    deckValue !== null &&
    dishValue !== null &&
    domeValue !== null;

  const result = inputsValid
    ? calcCompressionRatio(
        {
          bore: boreValue,
          stroke: strokeValue,
          chamberCc: chamberValue,
          gasketThickness: gasketValue,
          deckHeight: deckValue,
          pistonDishCc: dishValue,
          pistonDomeCc: domeValue,
        },
        system
      )
    : null;

  const changeSystem = (next: UnitSystem) => {
    setSystem(next);
    setBore("");
    setStroke("");
    setGasket("");
    setDeck("");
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
        label="Combustion chamber volume"
        unit="cc"
        value={chamber}
        onChange={setChamber}
      />
      <Field
        label="Head gasket thickness (optional)"
        unit={LENGTH_UNIT[system]}
        value={gasket}
        onChange={setGasket}
      />
      <Field
        label="Deck height (optional)"
        unit={LENGTH_UNIT[system]}
        value={deck}
        onChange={setDeck}
        allowNegative
      />
      <Field
        label="Piston dish volume (optional)"
        unit="cc"
        value={dish}
        onChange={setDish}
      />
      <Field
        label="Piston dome volume (optional)"
        unit="cc"
        value={dome}
        onChange={setDome}
      />
      <div
        aria-live="polite"
        className="pt-2 text-gray-900 dark:text-white font-bold"
      >
        {result ? (
          <>
            <div>Compression ratio: {formatNumber(result.ratio, 2)}:1</div>
            <div className="pt-2 text-sm font-normal text-gray-500 dark:text-gray-400">
              {formatNumber(result.sweptCc, 1)} cc swept,{" "}
              {formatNumber(result.clearanceCc, 1)} cc clearance (per cylinder)
            </div>
          </>
        ) : inputsValid ? (
          <span className="font-normal text-red-600 dark:text-red-400">
            Clearance volume must be above zero. Check the dome volume and deck
            height, which reduce it.
          </span>
        ) : requiredValid ? (
          <span className="font-normal text-red-600 dark:text-red-400">
            Invalid value for {invalidOptional.join(", ")}. Enter a valid
            number or leave it empty.
          </span>
        ) : (
          <span className="font-normal text-gray-500 dark:text-gray-400">
            Enter bore, stroke and chamber volume to see the compression ratio.
          </span>
        )}
      </div>
    </CalculatorShell>
  );
}
