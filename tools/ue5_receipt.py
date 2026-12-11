#!/usr/bin/env python
"""ue5/BUILD_RECEIPT_L3.txt — proof the UE5 native twin actually compiled (L3: the module, linked).

Reads the UnrealBuildTool log the battery wrote, checks the editor module DLL exists and was
rebuilt or confirmed up to date by THIS run, and that the kernel copy is byte-identical to the
one the browser compiles. Exit 1 if any of that is not true (a stale DLL is not a pass).

    python tools/ue5_receipt.py _out/battery-v050/ue5.log
"""
import filecmp
import hashlib
import json
import os
import re
import sys
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DLL = os.path.join(ROOT, "ue5", "Binaries", "Win64", "UnrealEditor-TheUntimely.dll")
KERNEL = os.path.join(ROOT, "tools", "wasm", "untimely_kernel.c")
COPY = os.path.join(ROOT, "ue5", "Source", "TheUntimely", "Private", "untimely_kernel.c")


def main():
    existing = len(sys.argv) == 4 and sys.argv[1] == "--verify-existing"
    log = sys.argv[2] if existing else (sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "_out", "ubt.log"))
    text = open(log, encoding="utf-8", errors="replace").read() if os.path.exists(log) else ""
    ok_line = re.search(r"^Result:\s*Succeeded\s*$", text, re.MULTILINE)
    problems = []
    actions = sys.argv[3] if existing else os.environ.get("UNTIMELY_UBT_ACTIONS")
    if actions:
        with open(actions, encoding="utf-8-sig") as f:
            graph = json.load(f)
        if graph.get("Actions") != [] or (not existing and "Exported build actions" not in text):
            problems.append("UBT still has native build work pending")
    if existing and os.path.isfile(DLL):
        sources = [os.path.join(base, n) for base, _, files in os.walk(os.path.join(ROOT, "ue5", "Source")) for n in files]
        if max(map(os.path.getmtime, sources)) > os.path.getmtime(DLL) or os.path.getmtime(actions) < os.path.getmtime(DLL):
            problems.append("native inputs or action graph do not match the linked DLL")
        if "UnrealEditor-TheUntimely.dll" not in text or open(DLL, "rb").read(2) != b"MZ":
            problems.append("cold-build log or DLL missing native link evidence")
    if re.search(r"^Result:\s*(?!Succeeded)\S+|Unhandled exception", text, re.MULTILINE):
        problems.append("UBT reported failure in this invocation")
    if not ok_line:
        problems.append("UBT did not report success in " + os.path.relpath(log, ROOT))
    if not os.path.exists(DLL):
        problems.append("no " + os.path.relpath(DLL, ROOT))
    if not filecmp.cmp(KERNEL, COPY, shallow=False):
        problems.append("ue5 kernel copy differs from tools/wasm/untimely_kernel.c")
    if problems:
        print("UE5 FAIL: " + "; ".join(problems))
        sys.exit(1)
    st = os.stat(DLL)
    rec = "\n".join(["L3", "module=TheUntimely", "engine=5.8", "dll=" + DLL, "dll_bytes=%d" % st.st_size,
                     "dll_mtime=" + time.strftime("%Y-%m-%dT%H:%M:%S", time.localtime(st.st_mtime)),
                     "kernel=tools/wasm/untimely_kernel.c (byte-identical copy compiled natively)",
                     "ubt=" + ok_line.group(0), "checked=" + time.strftime("%Y-%m-%dT%H:%M:%S")]) + "\n"
    if existing:
        rec += "verification=prior successful cold link; current UBT action graph empty; incremental executor shutdown failed\n"
        rec += "dll_sha256=" + hashlib.sha256(open(DLL, "rb").read()).hexdigest() + "\n"
    with open(os.path.join(ROOT, "ue5", "BUILD_RECEIPT_L3.txt"), "w", encoding="utf-8", newline="\n") as f:
        f.write(rec)
    print("UE5 OK · L3 · %s · %.1f KB · %s" % (os.path.basename(DLL), st.st_size / 1024, ok_line.group(0)))


if __name__ == "__main__":
    main()
