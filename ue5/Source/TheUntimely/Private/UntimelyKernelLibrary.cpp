// Copyright (c) 2026 Douglas P. Stoothoff.
#include "UntimelyKernelLibrary.h"
#include "UntimelyKernel.h"

FString UUntimelyKernelLibrary::GreekNumeral(int32 Year, bool bDropSigma)
{
	FString S;
	const int32 Th = wc_greek_glyph(Year, 3);
	if (Th) { S.AppendChar(TCHAR(0x0375)); S.AppendChar(TCHAR(Th)); }
	for (int32 Place = 2; Place >= 0; --Place)
	{
		const int32 G = wc_greek_glyph(Year, Place);
		if (!G || (bDropSigma && G == 0x3A3)) continue;
		S.AppendChar(TCHAR(G));
	}
	return S;
}
int32 UUntimelyKernelLibrary::YearsSecured(int32 KeepYears, int32 Living, int32 Target) { return wc_years_secured(KeepYears, Living, Target); }
int32 UUntimelyKernelLibrary::HemYear(int32 Years) { return wc_projection(Years); }

bool UUntimelyKernelLibrary::SelfTest(FString& OutReport)
{
	// The same probes tools/parity.mjs runs against the Wasm build and the JS twin.
	bool Ok = true;
	Ok &= wc_greek_glyph(2226, 2) == 0x3A3;                                  // Σ: the two hundred
	Ok &= wc_greek_glyph(2026, 2) == 0;                                      // no hundreds: the dropped sigma
	Ok &= wc_projection(200) == 2026 && wc_projection(0) == 2226;            // one sigma of Accents
	Ok &= wc_years_secured(27, 3, 3) == 27 && wc_years_secured(27, 2, 3) == 18;
	Ok &= wc_arrival(-134, 2359) == 2226;                                    // the lamp of 134 BC
	Ok &= FMath::Abs(wc_light_lag_days(0.388) - 141.717) < 1e-9;             // the Hem's light-lag
	Ok &= FMath::Abs(wc_dsb_ly(1561593600.0, 2353.46363) - 0.38846405709835424) < 1e-12; // the scratch note
	Ok &= wc_hash(1u, 2u) == wc_hash(1u, 2u);
	OutReport = Ok ? TEXT("THE WRONG CLOCK: native parity OK") : TEXT("THE WRONG CLOCK: native parity FAILED");
	return Ok;
}
