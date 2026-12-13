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
      {TABS.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`panel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          hidden={mode !== tab.id}
        >
          {tab.id === "engine-cc" && (
            <EngineDisplacement title="Engine Displacement Calculator" />
          )}
          {tab.id === "compression" && (
            <CompressionRatio title="Compression Ratio Calculator" />
          )}
          {tab.id === "engine-power" && (
            <EnginePower title="Engine Power Converter" />
          )}
        </div>
      ))}
    </div>
  );
}
