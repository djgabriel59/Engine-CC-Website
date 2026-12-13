export type UnitSystem = "metric" | "imperial";

const CC_PER_CUBIC_INCH = 16.387064;
const KW_PER_HP = 0.74569987;

/** Parses user input; returns null for empty, non-numeric or non-positive values. */
export function parsePositive(value: string): number | null {
  const n = parseFloat(value);
  return Number.isFinite(n) && n > 0 ? n : null;
}

/** Parses an optional input; empty is 0, invalid or negative is null. */
export function parseNonNegative(value: string): number | null {
  if (value.trim() === "") return 0;
  const n = parseFloat(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

/** Parses an optional signed input; empty is 0, invalid is null. */
export function parseSigned(value: string): number | null {
  if (value.trim() === "") return 0;
  const n = parseFloat(value);
  return Number.isFinite(n) ? n : null;
}

/** Parses a whole number >= 1, e.g. a cylinder count. */
export function parseCount(value: string): number | null {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 ? n : null;
}

/**
 * Swept volume of a single cylinder.
 * Metric takes bore/stroke in mm, imperial in inches.
 */
export function calcDisplacement(
  bore: number,
  stroke: number,
  system: UnitSystem
): { cc: number; cubicInches: number } {
  const volume = (Math.PI / 4) * bore * bore * stroke;
  if (system === "metric") {
    const cc = volume / 1000;
    return { cc, cubicInches: cc / CC_PER_CUBIC_INCH };
  }
  return { cc: volume * CC_PER_CUBIC_INCH, cubicInches: volume };
}

/**
 * Static compression ratio: (swept + clearance) / clearance.
 * Bore, stroke, gasket thickness and deck height follow the unit system;
 * chamber, dish and dome volumes are always in cc. Deck height is the piston
 * to deck distance at TDC (positive = piston below the deck, negative = above).
 * Dish adds to the clearance volume, dome subtracts from it. Returns null if
 * the clearance is not positive.
 */
export function calcCompressionRatio(
  input: {
    bore: number;
    stroke: number;
    chamberCc: number;
    gasketThickness: number;
    deckHeight: number;
    pistonDishCc: number;
    pistonDomeCc: number;
  },
  system: UnitSystem
): { ratio: number; sweptCc: number; clearanceCc: number } | null {
  const sweptCc = calcDisplacement(input.bore, input.stroke, system).cc;
  const gasketCc = calcDisplacement(input.bore, input.gasketThickness, system).cc;
  const deckCc = calcDisplacement(input.bore, input.deckHeight, system).cc;
  const clearanceCc =
    input.chamberCc + gasketCc + deckCc + input.pistonDishCc - input.pistonDomeCc;
  if (clearanceCc <= 0) return null;
  return { ratio: (sweptCc + clearanceCc) / clearanceCc, sweptCc, clearanceCc };
}

export const hpToKw = (hp: number) => hp * KW_PER_HP;
export const kwToHp = (kw: number) => kw / KW_PER_HP;

export function formatNumber(n: number, maxFractionDigits = 1): string {
  return n.toLocaleString("en-US", { maximumFractionDigits: maxFractionDigits });
}

/** Formats with up to `digits` significant digits, so small values don't collapse to 0. */
export function formatSignificant(n: number, digits = 4): string {
  return n.toLocaleString("en-US", { maximumSignificantDigits: digits });
}
