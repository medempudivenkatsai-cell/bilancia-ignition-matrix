/**
 * Unit conversion utilities.
 *
 * IMPORTANT: these functions are used only to bring two Measurements into a
 * common unit for INTERNAL COMPARISON (src/lib/comparison.ts) or for an
 * explicitly-labeled "converted" display value. They must never be used to
 * silently overwrite or replace a stored Measurement's original value/unit.
 * The original value and unit are always what gets rendered in fuel/source
 * panels; a conversion is only ever shown as a clearly labeled addition.
 */

export function celsiusToKelvin(c: number): number {
  return c + 273.15;
}

export function kelvinToCelsius(k: number): number {
  return k - 273.15;
}

export function fahrenheitToCelsius(f: number): number {
  return ((f - 32) * 5) / 9;
}

export function celsiusToFahrenheit(c: number): number {
  return (c * 9) / 5 + 32;
}

export function wPerM2ToKwPerM2(w: number): number {
  return w / 1000;
}

export function kwPerM2ToWPerM2(kw: number): number {
  return kw * 1000;
}

export function kjToMj(kj: number): number {
  return kj / 1000;
}

export function mjToKj(mj: number): number {
  return mj * 1000;
}

/**
 * Converts a numeric temperature value to Celsius given its source unit.
 * Returns null if the unit is not a recognized temperature unit.
 */
export function toCelsius(value: number, unit: string): number | null {
  const u = unit.trim().toLowerCase();
  if (u === "\u00b0c" || u === "c" || u === "celsius") return value;
  if (u === "k" || u === "kelvin") return kelvinToCelsius(value);
  if (u === "\u00b0f" || u === "f" || u === "fahrenheit") return fahrenheitToCelsius(value);
  return null;
}

/**
 * Converts a numeric heat-flux value to kW/m^2 given its source unit.
 * Returns null if the unit is not a recognized heat-flux unit.
 */
export function toKwPerM2(value: number, unit: string): number | null {
  const u = unit.trim().toLowerCase().replace(/\s/g, "");
  if (u === "kw\u00b7m\u207b\u00b2" || u === "kw/m2" || u === "kw/m\u00b2" || u === "kwm-2") return value;
  if (u === "w\u00b7m\u207b\u00b2" || u === "w/m2" || u === "w/m\u00b2" || u === "wm-2") return wPerM2ToKwPerM2(value);
  return null;
}

/**
 * Parses a Measurement's value into a numeric [min, max] range for
 * comparison purposes. Handles a plain number, or a string range like
 * "443-491" or "300 - 350". Returns null (rather than guessing) if the
 * string cannot be confidently parsed as a simple numeric range \u2014 e.g.
 * multi-part strings like "248 \u00b0C (65 octane); ..." are intentionally
 * rejected here rather than partially parsed.
 */
export function parseNumericRange(value: number | string): [number, number] | null {
  if (typeof value === "number") return [value, value];
  const trimmed = value.trim();
  const rangeMatch = trimmed.match(/^([<>]?\s*-?\d+(?:\.\d+)?)\s*-\s*(-?\d+(?:\.\d+)?)$/);
  if (rangeMatch) {
    const lo = parseFloat(rangeMatch[1].replace(/[<>]/g, ""));
    const hi = parseFloat(rangeMatch[2]);
    if (!Number.isNaN(lo) && !Number.isNaN(hi)) return [Math.min(lo, hi), Math.max(lo, hi)];
  }
  const singleMatch = trimmed.match(/^[<>]?\s*(-?\d+(?:\.\d+)?)$/);
  if (singleMatch) {
    const v = parseFloat(singleMatch[1]);
    if (!Number.isNaN(v)) return [v, v];
  }
  return null;
}
