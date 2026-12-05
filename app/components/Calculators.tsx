"use client";

import { useState } from "react";
import CompressionRatio from "./CompressionRatio";
import EngineDisplacement from "./EngineDisplacement";
import EnginePower from "./EnginePower";
import Tabs from "./ui/Tabs";

const TABS = [
  { id: "engine-cc", label: "Engine Displacement" },
  { id: "compression", label: "Compression Ratio" },
  { id: "engine-power", label: "Power Converter" },
] as const;

type Mode = (typeof TABS)[number]["id"];

export default function Calculators() {
  const [mode, setMode] = useState<Mode>("engine-cc");
  return (
    <div className="w-full max-w-lg">
      <Tabs tabs={[...TABS]} active={mode} onChange={setMode} />
      <div role="tabpanel" id={`panel-${mode}`} aria-labelledby={`tab-${mode}`}>
        {mode === "engine-cc" && (
          <EngineDisplacement title="Engine Displacement Calculator" />
        )}
        {mode === "compression" && (
          <CompressionRatio title="Compression Ratio Calculator" />
        )}
        {mode === "engine-power" && (
          <EnginePower title="Engine Power Converter" />
        )}
      </div>
    </div>
  );
}
