// Copyright (c) 2026 Douglas P. Stoothoff.
#pragma once

// THE WRONG CLOCK, declared for C++. Private/untimely_kernel.c is a VERBATIM copy of tools/wasm/untimely_kernel.c,
// the file polyitch compiles to Wasm for the browser. tools/parity.mjs proves the Wasm build and the JS twin agree;
// this module proves the native compile agrees with both (UUntimelyKernelLibrary::SelfTest).
#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif
uint32_t wc_hash(uint32_t a, uint32_t b);
double   wc_rand01(uint32_t seed, uint32_t i);
int32_t  wc_years_secured(int32_t keep_years, int32_t living, int32_t target);
int32_t  wc_projection(int32_t years);
int32_t  wc_greek_glyph(int32_t n, int32_t place);
double   wc_light_lag_days(double ly);
double   wc_dsb_ly(double t, double v);
int32_t  wc_arrival(int32_t lamp_year, int32_t count);
int32_t  wc_score(int32_t years, int32_t living, int32_t expired, int32_t converted, int32_t rounds);
int32_t  wc_threat(int32_t dist, int32_t move, int32_t reach);
#ifdef __cplusplus
}
#endif
