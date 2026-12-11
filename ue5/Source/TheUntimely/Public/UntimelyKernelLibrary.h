// Copyright (c) 2026 Douglas P. Stoothoff.
#pragma once

#include "CoreMinimal.h"
#include "Kismet/BlueprintFunctionLibrary.h"
#include "UntimelyKernelLibrary.generated.h"

/**
 * Blueprint face of THE WRONG CLOCK: the Greek numerals with and without the dropped sigma, the years a
 * Keeping secures, and the year the frontier reaches the 0.388 ly Hem — the same answers the browser gets.
 */
UCLASS()
class THEUNTIMELY_API UUntimelyKernelLibrary : public UBlueprintFunctionLibrary
{
	GENERATED_BODY()
public:
	/** The Greek alphabetic numeral for Year, as the Wrong Clock engraves it; bDropSigma omits the 200. */
	UFUNCTION(BlueprintPure, Category = "The Untimely|Wrong Clock")
	static FString GreekNumeral(int32 Year, bool bDropSigma);

	/** Years a Keeping secures: its Accents' worth, scaled by the copies alive (up to the target). */
	UFUNCTION(BlueprintPure, Category = "The Untimely|Wrong Clock")
	static int32 YearsSecured(int32 KeepYears, int32 Living, int32 Target);

	/** The year humanity's frontier reaches the Hem, after Years of Accents kept (of 200). */
	UFUNCTION(BlueprintPure, Category = "The Untimely|Wrong Clock")
	static int32 HemYear(int32 Years);

	/** Run the parity probes against values the JS twin and the Wasm build also produce. */
	UFUNCTION(BlueprintCallable, Category = "The Untimely|Wrong Clock")
	static bool SelfTest(FString& OutReport);
};
