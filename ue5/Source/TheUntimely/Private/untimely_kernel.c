/* =========================================================================
 * THE WRONG CLOCK — the arithmetic kernel of THE UNTIMELY.
 *
 * WHY THIS IS IN C (the technique citation — see docs/POLYGLOT.md)
 * =========================================================================
 * The Wrong Clock is a bronze computer. This is its ledger, in the language
 * nearest to bronze: integers, a few IEEE-754 doubles, + - * / and nothing
 * else (no libm), so the browser (Wasm, polyitch's clang backend), the
 * JavaScript twin (live/src/kernels.js) and Unreal Engine 5 (a byte-identical
 * copy in ue5/Source/TheUntimely/Private/ compiled by UnrealBuildTool) agree
 * to the last bit.
 *
 *   wc_greek_glyph     the Greek alphabetic numeral for one decimal place:
 *                      2226 = ͵ΒΣΚϚ; drop the Σ (200) and it reads 2026
 *   wc_years_secured   years a Keeping secures: its Accents' worth, scaled by
 *                      how many copies survived (up to the target)
 *   wc_projection      the year the frontier reaches the 0.388 ly Hem
 *   wc_arrival         the Visitor's year from the lamp's year and its count
 *   wc_light_lag_days  how late Sol's news is at a distance in light-years
 *   wc_dsb_ly          Distance Since Birth (Jonathan's scratch note)
 *   wc_score           the points a Keeping is worth
 *   wc_threat          could an enemy reach a shelf next round (autopilot)
 *   wc_hash / rand01   tie-breaks, the leaves' stains
 * ========================================================================= */
#include <stdint.h>

#if defined(__wasm__) || defined(__wasm32__)
#define EXPORT(name) __attribute__((export_name(#name)))
#else
#define EXPORT(name)
#endif

#define KM_PER_LY      9460730472580.8
#define DAYS_PER_YEAR  365.25

static uint32_t mix(uint32_t a, uint32_t b) {
  uint32_t h = (a ^ 0x9E3779B9u) * 0x85EBCA6Bu;
  h = h ^ b;
  h = (h ^ (h >> 16)) * 0x7FEB352Du;
  h = (h ^ (h >> 15)) * 0x846CA68Bu;
  return h ^ (h >> 16);
}
EXPORT(wc_hash) uint32_t wc_hash(uint32_t a, uint32_t b) { return mix(a, b); }
EXPORT(wc_rand01) double wc_rand01(uint32_t seed, uint32_t i) { return (double)mix(seed, i) / 4294967296.0; }

EXPORT(wc_years_secured) int32_t wc_years_secured(int32_t keep_years, int32_t living, int32_t target) {
  int32_t l;
  if (living <= 0 || keep_years <= 0) return 0;
  if (target <= 0) return keep_years;
  l = living < target ? living : target;
  return (keep_years * l) / target;
}

EXPORT(wc_projection) int32_t wc_projection(int32_t years) { return 2226 - years; }

/* Capital Greek numerals (Unicode code points). Units 1-9: Α Β Γ Δ Ε Ϛ Ζ Η Θ; tens: Ι Κ Λ Μ Ν Ξ Ο Π Ϟ;
 * hundreds: Ρ Σ Τ Υ Φ Χ Ψ Ω Ϡ. Thousands reuse the units behind the keraia ͵ (added by the caller). */
static const int32_t UNITS[10] = { 0, 0x391, 0x392, 0x393, 0x394, 0x395, 0x3DA, 0x396, 0x397, 0x398 };
static const int32_t TENS[10] = { 0, 0x399, 0x39A, 0x39B, 0x39C, 0x39D, 0x39E, 0x39F, 0x3A0, 0x3DE };
static const int32_t HUNDREDS[10] = { 0, 0x3A1, 0x3A3, 0x3A4, 0x3A5, 0x3A6, 0x3A7, 0x3A8, 0x3A9, 0x3E0 };
EXPORT(wc_greek_glyph) int32_t wc_greek_glyph(int32_t n, int32_t place) {
  int32_t d, i;
  if (n < 0) n = -n;
  d = n;
  for (i = 0; i < place; i++) d = d / 10;
  d = d % 10;
  if (place == 0 || place == 3) return UNITS[d];
  if (place == 1) return TENS[d];
  if (place == 2) return HUNDREDS[d];
  return 0;
}

EXPORT(wc_light_lag_days) double wc_light_lag_days(double ly) { if (ly < 0.0) ly = -ly; return ly * DAYS_PER_YEAR; }
EXPORT(wc_dsb_ly) double wc_dsb_ly(double t, double v) { return (52.0 + t * v) / KM_PER_LY; }

/* The Visitor's year: the lamp seen in lamp_year (negative = BC; there is no year zero) plus count years. */
EXPORT(wc_arrival) int32_t wc_arrival(int32_t lamp_year, int32_t count) {
  int32_t astro = lamp_year < 0 ? lamp_year + 1 : lamp_year;
  int32_t r = astro + count;
  return r <= 0 ? r - 1 : r;
}

EXPORT(wc_score) int32_t wc_score(int32_t years, int32_t living, int32_t expired, int32_t converted, int32_t rounds) {
  int32_t s = years * 1000 + living * 250 + converted * 150 - expired * 400 + rounds * 10;
  if (expired == 0) s += 500;
  return s < 0 ? 0 : s;
}

EXPORT(wc_threat) int32_t wc_threat(int32_t dist, int32_t move, int32_t reach) { return dist <= move + reach ? 1 : 0; }
