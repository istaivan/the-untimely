#!/bin/bash
# usage: run.sh <promptname> <ref...>   (refs relative to staging3-claude-v095)
cd "/d/DPS Phaser Projects/EARLY transmedia jam 12-08-2026/swarm/staging3-claude-v095"
B="D:/DPS Phaser Projects/EARLY transmedia jam 12-08-2026/swarm/staging3-claude-v095"
p=$1; shift; args=()
for r in "$@"; do args+=(-i "$B/$r"); done
timeout 1200 codex exec --skip-git-repo-check -s workspace-write -C gen "${args[@]}" - < gen/prompt-$p.txt > gen/log-$p.txt 2>&1
echo "$p exit=$?" >> gen/RUNS.txt
