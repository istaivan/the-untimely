// Copyright (c) 2026 Douglas P. Stoothoff.
using UnrealBuildTool;
public class TheUntimelyTarget : TargetRules
{
    public TheUntimelyTarget(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Game;
        DefaultBuildSettings = BuildSettingsVersion.V5;
        bOverrideBuildEnvironment = true;   // the installed engine: never Unique
        ExtraModuleNames.Add("TheUntimely");
    }
}
