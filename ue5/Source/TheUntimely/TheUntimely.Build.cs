// Copyright (c) 2026 Douglas P. Stoothoff.
using UnrealBuildTool;

public class TheUntimely : ModuleRules
{
	public TheUntimely(ReadOnlyTargetRules Target) : base(Target)
	{
		PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;

		// Private/untimely_kernel.c is a byte-identical copy of tools/wasm/untimely_kernel.c, the same C the browser
		// runs as Wasm (polyitch's clang backend). Compiling it in-module is what makes the dropped sigma drop
		// exactly the same two hundred years natively and in the browser, by construction.
		CStandard   = CStandardVersion.C99;
		CppStandard = CppStandardVersion.Cpp20;

		PublicDependencyModuleNames.AddRange(new string[] { "Core", "CoreUObject", "Engine" });
	}
}
