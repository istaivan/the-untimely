// Copyright (c) 2026 Douglas P. Stoothoff.
using UnrealBuildTool;
public class TheUntimelyEditorTarget : TargetRules
{
    public TheUntimelyEditorTarget(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Editor;
        DefaultBuildSettings = BuildSettingsVersion.V5;
        bOverrideBuildEnvironment = true;   // the installed engine: never Unique
        ExtraModuleNames.Add("TheUntimely");
    }
}
