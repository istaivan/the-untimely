# Listening queue — v0.70 (cursor)

For Douglas. Metadata only. No ear. File sizes are the cheap stand-in for duration; nothing was probed.

## The 61 versus 62 count

`live/src/musicdb.js` has 75 tracks. `screened: true` is 61. `screened: false` is 14 (a prior game is named in the selection table).
`docs/MUSIC_SELECTION.md` has 75 data rows under one header. Its own last line already says "75 tracks · 61 metadata-screened · 14 already shipped in a prior DPS game." The phrase occurs 63 times: the 61 screened rows, the introductory sentence, and that closing tally. A grep that returned 62 caught the rows plus one of those two sentences. There is no 62nd track. HANDOFF's 61 is the flag.

## Listen first — the 14 already shipped in a prior game

These are the ones a previous game already put in front of an ear. Strike only if this game should not share them.

| order | slot | bed | serial | title | prior | master size |
|---|---|---|---|---|---|---|
| 1 | lost | — | 0660 | Ephemerality | Rider Of The Nine Planes | 8.2 MB |
| 2 | bgm05 | ep1 | 0643 | Ars Goetica - The March Of The Seventy-Two Demons | Rider Of The Nine Planes | 7.3 MB |
| 3 | bgm07 | ep1 | 0645 | Ode To The Archomental Of Smoke | Rider Of The Nine Planes | 5.7 MB |
| 4 | bgm09 | ep1 | 0966 | Cimmerian Wrath | Rider Of The Nine Planes | 6.5 MB |
| 5 | bgm13 | ep1 | 0689 | Galloping Scourges | Rider Of The Nine Planes | 7.2 MB |
| 6 | bgm16 | ep1 | 0937 | Umbral Solstice | Rider Of The Nine Planes | 5.9 MB |
| 7 | bgm22 | ep2 | 1050 | Ascent Of The Iron Marionettes | Penguin Game BU-GD Game 2026-04-10, Repurpose Nine Planes To Warmth Summer Best | 6.8 MB |
| 8 | bgm26 | ep2 | 0949 | The Crystal Castle | Rider Of The Nine Planes | 4.4 MB |
| 9 | bgm47 | ep3 | 1014 | Jökulhlaup Whisper at the Basalt Brink | Repurpose Nine Planes To Warmth Summer Best 2026 | 7.1 MB |
| 10 | bgm48 | ep3 | 1116 | Liminal Apricity Weave | Repurpose Nine Planes To Warmth Summer Best 2026 | 13.2 MB |
| 11 | bgm54 | — | 0623A | Odd Little Ways, Parte The Third (Alpha Remaster) | Kernogram Smashers February 2026, Meaty Tesseract Ham Jam February 2026, Penguin | 7.0 MB |
| 12 | bgm60 | — | 0617 | Readmittance To Polite Society | Mini Jam 216 Psionic Xybots 2026-07-30, SPEED Micro Jam 62 2026-07-31 | 6.0 MB |
| 13 | bgm63 | — | 0683 | Warmed-Over Remorse | Rider Of The Nine Planes | 5.5 MB |
| 14 | bgm65 | — | 0762 | I Had The Thought, But You Were Not There | Mini Jam 216 Psionic Xybots 2026-07-30, SPEED Micro Jam 62 2026-07-31 | 9.2 MB |

## Then the 61 never shipped in a prior DPS game

In table order, which is play order: title, crawl, chronicle, the episode beds. `bed` is the column in the selection. Title, crawl, chronicle, sigma, kept, ending, and credits are their own cards. `ep1` / `ep2` / `ep3` beds play under that episode's boards.

| order | slot | bed | serial | title | master size |
|---|---|---|---|---|---|
| 1 | title | — | 1069 | Vladyčьstva Nevidęštaa 03 (Kъnězьstvo Věčьnoe) | 14.0 MB |
| 2 | crawl | — | 1044 | March Of The Long-Gones | 17.2 MB |
| 3 | chronicle | — | 1129 | Nólë i Meneldilo – Lore of the Astronomer 08 Lumbar | 5.7 MB |
| 4 | sigma | — | 0963 | Palimpsest of Fallen Hegemony 04 - Vortex Dirge submission for Impressions Composing Jam OST 2 hosted by KaleOverlord for Itch.IO | 4.6 MB |
| 5 | kept | — | 0659 | Luck Will Turn | 6.0 MB |
| 6 | ending | — | 1068 | Vladyčьstva Nevidęštaa 02 (Prědělъ Sъvězdьnъ) | 13.2 MB |
| 7 | credits | — | 1067 | Vladyčьstva Nevidęštaa 01 (Nevidęštu) | 2.6 MB |
| 8 | bgm01 | ep1 | 0620 | The High Seas (We Have NEVER Condoned Piracy!) | 5.4 MB |
| 9 | bgm02 | ep1 | 1111 | Crimson Harbor Sea Breeze | 10.2 MB |
| 10 | bgm03 | ep1 | 0619 | Empty Grail | 4.4 MB |
| 11 | bgm04 | ep1 | 1052 | Hammer And Anvil | 6.8 MB |
| 12 | bgm06 | ep1 | 1065 | Prorogation Of The Crow Parliament | 4.8 MB |
| 13 | bgm08 | ep1 | 0962 | Palimpsest of Fallen Hegemony 03 - Zenith Of Opulence submission for Impressions Composing Jam OST 2 hosted by KaleOverlord for Itch.IO | 4.0 MB |
| 14 | bgm10 | ep1 | 0943 | Zephyr's Zeal of Abdastartus - submission for Music Motif Challenge II for itch.io hosted by 8 bits to Infinity (Accidental Long Form) | 10.4 MB |
| 15 | bgm11 | ep1 | 1017 | Pufferfish Tide Stroll | 17.7 MB |
| 16 | bgm12 | ep1 | 0613 | All Hail The Made-Up Thing | 3.9 MB |
| 17 | bgm14 | ep1 | 0954 | The Hero's Fall submission for Weekly Note Composing Jam 5 hosted by emscottish for Itch.IO February 2025 | 5.2 MB |
| 18 | bgm15 | ep1 | 1029 | Age & Treachery_01 Knots Of Deceit | 4.8 MB |
| 19 | bgm17 | ep2 | 0854 | Hey, How Do All These Dials Work | 10.0 MB |
| 20 | bgm18 | ep2 | 0870 | 積ん読 (Tsundoku) | 8.1 MB |
| 21 | bgm19 | ep2 | 0626 | Theory Versus Application | 5.1 MB |
| 22 | bgm20 | ep2 | 0670 | Applied Ingenuity | 9.2 MB |
| 23 | bgm21 | ep2 | 1046 | Ferromagnetic Frolic | 9.0 MB |
| 24 | bgm23 | ep2 | 0696 | Aoi Kami No Urabanashi | 6.6 MB |
| 25 | bgm24 | ep2 | 0936 | Oyayubi Shifuto - 親指シフト - thumb shift keyboard - Copy | 9.7 MB |
| 26 | bgm25 | ep2 | 0814A | Hump-Day Baroque Rag (Alpha Remaster) | 8.2 MB |
| 27 | bgm27 | ep2 | 1107 | Five Hands' Aisholm Guildhouse | 3.4 MB |
| 28 | bgm28 | ep2 | 0985 | Brass Button Blues submission for Weekly Note Composing Jam 18 hosted by emscottish for Itch.IO May 2025 | 6.1 MB |
| 29 | bgm29 | ep2 | 1035 | River Qix Waterfall | 10.2 MB |
| 30 | bgm30 | ep2 | 0843 | Jocund Spilth Of False Ebony | 14.2 MB |
| 31 | bgm31 | ep2 | 0959 | Octadic Rumpus Scherzo submission for Weekly Note Composing Jam 8 hosted by emscottish for Itch.IO March 2025 | 11.6 MB |
| 32 | bgm32 | ep2 | 0713 | Hanlon's Razor | 8.9 MB |
| 33 | bgm33 | ep2 | 0610 | Other Duties As Assigned | 4.1 MB |
| 34 | bgm34 | ep3 | 0893 | High-Dimensional Space | 6.7 MB |
| 35 | bgm35 | ep3 | 0892 | Artificial Boredom | 7.5 MB |
| 36 | bgm36 | ep3 | 1049 | Smells Like Terran Spirit I - The Governors Of All Forty-Eight States Salute You | 5.9 MB |
| 37 | bgm37 | ep3 | 0758 | November Mandelbrot | 7.6 MB |
| 38 | bgm38 | ep3 | 1112 | Lab-Born Vengeance | 5.2 MB |
| 39 | bgm39 | ep3 | 1137 | Hamiltonian v1 | 6.4 MB |
| 40 | bgm40 | ep3 | 0850 | Spherical Cow Problem | 7.5 MB |
| 41 | bgm41 | ep3 | 0761 | Grinding Meets The Singularity | 7.7 MB |
| 42 | bgm42 | ep3 | 1077 | Disconnect | 5.8 MB |
| 43 | bgm43 | ep3 | 0775A | Moebius Cul-De-Sac (Alpha Remaster) | 15.2 MB |
| 44 | bgm44 | ep3 | 0852 | The God Of Near-Misses | 7.8 MB |
| 45 | bgm45 | ep3 | 0858 | Obsolete Assumptions | 11.7 MB |
| 46 | bgm46 | ep3 | 0918 | Spindrift - First BHSA Music Jam hosted by Skitto & BHSA for Itch.IO October 2024 | 4.4 MB |
| 47 | bgm49 | ep3 | 1076 | Perseverance 1 | 19.9 MB |
| 48 | bgm50 | ep3 | 0802 | Zero-Sum Games | 3.4 MB |
| 49 | bgm51 | ep3 | 0789 | Wrangling Psychofauna In The Cognitive Wild West | 6.1 MB |
| 50 | bgm52 | ep3 | 0615 | Answer To Everything | 4.4 MB |
| 51 | bgm53 | — | 0598 | Odd Little Ways, Parte The Second (Extended) | 2.9 MB |
| 52 | bgm55 | — | 0649 | Just A Little Stroll | 6.2 MB |
| 53 | bgm56 | — | 0691 | Bemused Repose | 6.6 MB |
| 54 | bgm57 | — | 0693 | Pensive Unquiet | 5.1 MB |
| 55 | bgm58 | — | 0705 | Journey Of Doubt | 11.3 MB |
| 56 | bgm59 | — | 0587 | Why Are You Malfunctioning (Whimsy #2) | 3.5 MB |
| 57 | bgm61 | — | 0630 | Understanding Me Might Prove Damaging | 3.7 MB |
| 58 | bgm62 | — | 0662 | You Are Aware We Can't Talk, Right | 5.6 MB |
| 59 | bgm64 | — | 0709 | Okay, You Don't Get Believed Either, Then | 7.5 MB |
| 60 | bgm66 | — | 0855 | Didn't Know I Was Still Alive | 13.9 MB |
| 61 | bgm67 | — | 0862 | Self-Selecting Out Of The Process | 12.1 MB |

Counts written: prior 14, screened 61.
