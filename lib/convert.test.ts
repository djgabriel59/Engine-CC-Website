import { describe, expect, it } from "vitest";
import {
  calcCompressionRatio,
  calcDisplacement,
  formatNumber,
  formatSignificant,
  hpToKw,
  kwToHp,
  parseCount,
  parseNonNegative,
  parsePositive,
  parseSigned,
} from "./convert";

describe("parsePositive", () => {
  it("accepts positive numbers", () => {
    expect(parsePositive("86")).toBe(86);
    expect(parsePositive("1.5")).toBe(1.5);
  });

  it.each(["", "abc", "0", "-5", "Infinity"])("rejects %j", (input) => {
    expect(parsePositive(input)).toBeNull();
  });
});

describe("parseNonNegative", () => {
  it("treats empty input as 0", () => {
    expect(parseNonNegative("")).toBe(0);
    expect(parseNonNegative("   ")).toBe(0);
  });

  it("accepts zero and positive numbers", () => {
    expect(parseNonNegative("0")).toBe(0);
    expect(parseNonNegative("2.5")).toBe(2.5);
  });

  it.each(["-1", "abc"])("rejects %j", (input) => {
    expect(parseNonNegative(input)).toBeNull();
  });
});

describe("parseSigned", () => {
  it("treats empty input as 0", () => {
    expect(parseSigned("")).toBe(0);
  });

  it("accepts negative and positive numbers", () => {
    expect(parseSigned("-0.5")).toBe(-0.5);
    expect(parseSigned("0.5")).toBe(0.5);
  });

  it("rejects non-numeric input", () => {
    expect(parseSigned("abc")).toBeNull();
  });
});

describe("parseCount", () => {
  it("accepts whole numbers of 1 or more", () => {
    expect(parseCount("1")).toBe(1);
    expect(parseCount("4")).toBe(4);
  });

  it.each(["", "0", "-2", "2.5", "abc"])("rejects %j", (input) => {
    expect(parseCount(input)).toBeNull();
  });
});

describe("calcDisplacement", () => {
  it("calculates a metric 86 x 86 mm cylinder", () => {
    const { cc, cubicInches } = calcDisplacement(86, 86, "metric");
    expect(cc).toBeCloseTo(499.56, 1);
    expect(cubicInches).toBeCloseTo(30.49, 1);
  });

  it("calculates an imperial 4 x 3 in cylinder", () => {
    const { cc, cubicInches } = calcDisplacement(4, 3, "imperial");
    expect(cubicInches).toBeCloseTo(37.699, 2);
    expect(cc).toBeCloseTo(617.78, 1);
  });

  it("gives the same result for equivalent metric and imperial inputs", () => {
    const metric = calcDisplacement(25.4 * 4, 25.4 * 3, "metric");
    const imperial = calcDisplacement(4, 3, "imperial");
    expect(metric.cc).toBeCloseTo(imperial.cc, 6);
    expect(metric.cubicInches).toBeCloseTo(imperial.cubicInches, 6);
  });

  it("scales linearly with stroke", () => {
    const single = calcDisplacement(86, 86, "metric").cc;
    const double = calcDisplacement(86, 172, "metric").cc;
    expect(double).toBeCloseTo(single * 2, 10);
  });
});

describe("calcCompressionRatio", () => {
  const base = {
    bore: 86,
    stroke: 86,
    chamberCc: 50,
    gasketThickness: 0,
    deckHeight: 0,
    pistonDishCc: 0,
    pistonDomeCc: 0,
  };

  it("calculates the base case", () => {
    const result = calcCompressionRatio(base, "metric");
    expect(result?.ratio).toBeCloseTo(10.99, 2);
    expect(result?.sweptCc).toBeCloseTo(499.56, 1);
    expect(result?.clearanceCc).toBeCloseTo(50, 10);
  });

  it("includes gasket and deck height in the clearance volume", () => {
    const result = calcCompressionRatio(
      { ...base, gasketThickness: 1, deckHeight: 0.5 },
      "metric"
    );
    expect(result?.clearanceCc).toBeCloseTo(58.71, 2);
    expect(result?.ratio).toBeCloseTo(9.51, 2);
  });

  it("lowers the ratio for a piston below the deck and raises it above", () => {
    const below = calcCompressionRatio({ ...base, deckHeight: 0.5 }, "metric");
    const above = calcCompressionRatio({ ...base, deckHeight: -0.5 }, "metric");
    expect(below?.ratio).toBeCloseTo(10.44, 2);
    expect(above?.ratio).toBeCloseTo(11.61, 2);
  });

  it("lowers the ratio with a dish and raises it with a dome", () => {
    const dish = calcCompressionRatio({ ...base, pistonDishCc: 5 }, "metric");
    const dome = calcCompressionRatio({ ...base, pistonDomeCc: 5 }, "metric");
    expect(dish?.ratio).toBeCloseTo(10.08, 2);
    expect(dome?.ratio).toBeCloseTo(12.1, 2);
  });

  it("returns null when the clearance volume is not positive", () => {
    expect(
      calcCompressionRatio({ ...base, pistonDomeCc: 50 }, "metric")
    ).toBeNull();
    expect(
      calcCompressionRatio({ ...base, pistonDomeCc: 60 }, "metric")
    ).toBeNull();
  });

  it("gives the same ratio for equivalent metric and imperial inputs", () => {
    const metric = calcCompressionRatio(
      { ...base, gasketThickness: 1, deckHeight: 0.5 },
      "metric"
    );
    const imperial = calcCompressionRatio(
      {
        ...base,
        bore: 86 / 25.4,
        stroke: 86 / 25.4,
        gasketThickness: 1 / 25.4,
        deckHeight: 0.5 / 25.4,
      },
      "imperial"
    );
    expect(imperial?.ratio).toBeCloseTo(metric!.ratio, 6);
  });
});

describe("hp and kW conversion", () => {
  it("converts horsepower to kilowatts", () => {
    expect(hpToKw(100)).toBeCloseTo(74.57, 2);
    expect(hpToKw(0)).toBe(0);
  });

  it("converts kilowatts to horsepower", () => {
    expect(kwToHp(74.57)).toBeCloseTo(100, 1);
  });

  it("round-trips without drift", () => {
    expect(kwToHp(hpToKw(250))).toBeCloseTo(250, 10);
    expect(hpToKw(kwToHp(180))).toBeCloseTo(180, 10);
  });
});

describe("formatNumber", () => {
  it("rounds and groups thousands", () => {
    expect(formatNumber(1998.2, 0)).toBe("1,998");
    expect(formatNumber(499.56, 1)).toBe("499.6");
    expect(formatNumber(9.5086, 2)).toBe("9.51");
  });

  it("defaults to one fractional digit", () => {
    expect(formatNumber(1998.24)).toBe("1,998.2");
  });
});

describe("formatSignificant", () => {
  it("keeps small values from collapsing to 0", () => {
    expect(formatSignificant(0.001341)).toBe("0.001341");
    expect(formatSignificant(74.57)).toBe("74.57");
  });
});

describe("invalid input sentinel", () => {
  it("is rejected by every parser, including optional ones", () => {
    expect(parseNonNegative("NaN")).toBeNull();
    expect(parseSigned("NaN")).toBeNull();
    expect(parsePositive("NaN")).toBeNull();
  });
});
