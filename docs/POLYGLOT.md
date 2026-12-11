# The Untimely — the languages and their jobs (v0.50)

The game is a JavaScript + Phaser 4 page (`live/`). Seven kernels in seven other languages are compiled to
WebAssembly by **polyitch** (`D:\DPS Polyglot UE5 Tool`) and ride inside the same itch zip. Every export has a
JavaScript twin in `live/src/kernels.js`; at boot a Wasm export is adopted only if it answers every probe exactly
like its twin (`tools/parity.mjs` checks 6,913 cases; 31/31 adopted). No log, exp or pow anywhere: integers and
plain + − × ÷, so every language agrees to the last bit. A missing module leaves the twin in charge.

| Language | Source | Job | Exports | In play |
|---|---|---|---|---|
| C99 | `tools/wasm/untimely_kernel.c` | **THE WRONG CLOCK** — Greek numerals (͵ΒΣΚϚ and the dropped Σ), years secured, the Hem year, scores, tie-breaks. Also compiled by **UBT** into the UE5 module `TheUntimely` | 10 | the title dial, every result card, every enemy's choice |
| Zig | `zig/main.zig` | **THE SCRIPTORIUM** — copies surviving (u64 fixed point), the evercookie respawn, quorum, drift, reach | 5 | the respawn rule and every range check |
| WAT | `wat/calendar.wat` | **THE CALENDAR** — Julian day numbers, AUC, Olympiads, ages; hand-written | 4 | the HUD's "AUC 666 · OLYMPIAD 173"; Jonathan's 18,074 days |
| Go (TinyGo) | `go/main.go` | **THE CHRONICLER** — which line is spoken, the leaves' hands, where the fire took them | 3 | prebuttals, barks, the burned leaves (in game and in the PDF) |
| AssemblyScript | `assembly/index.ts` | **THE CARTEL LEDGER** — House Phoebus' planned obsolescence | 3 | the Reliquary catalogue's estimates |
| D (-betterC) | `d/plate.d` | **THE PUSHER PLATE** — pulse propulsion in integers, CTFE-asserted | 3 | the Almanac's road to the Hem |
| Odin | `odin/lamp.odin` | **THE LAMP** — the Odometrists' courtesy lamp | 3 | the Almanac; the Visitors' arrival time |

**polyasset** (house formats, decoded in the browser): `assets/models/wrongclock.stl` + `orion.stl` (binary STL,
parsed in `src/assets.js`, drawn as turning wireframes behind the cards), `assets/tex/portraits.qoi` (QOI via
`polyasset.still`, every portrait in the game), `assets/vec/sigils.dxf` + `accents.dxf` (DXF via
`polyasset.vectors`: the two houses' sigils, the fifty Accents on a spiral). `polyasset gameplay`: in play.
