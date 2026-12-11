@echo off
rem UBT L3: the native twin of THE WRONG CLOCK. -NoUBA -MaxParallelActions=2 (the 32 GB UBA livelock, TOOLCHAIN_REGISTRY).
rem Run under gentle:  python "D:/dps phaser projects/tools/gentle.py" run --preset ubt --release -- cmd /c tools\ubt_build.cmd
setlocal
set "TraceSession="
if defined UNTIMELY_UBT_ACTIONS set TraceSession=-Session=UntimelyRelease -WriteOutdatedActions="%UNTIMELY_UBT_ACTIONS%"
call "C:\Program Files\Epic Games\UE_5.8\Engine\Build\BatchFiles\Build.bat" TheUntimelyEditor Win64 Development -Project="%~dp0..\ue5\TheUntimely.uproject" -Log="%~dp0..\_out\ubt-incremental.log" %TraceSession% -WaitMutex -NoUBA -MaxParallelActions=2 -NoHotReloadFromIDE
exit /b %ERRORLEVEL%
