# sim-joins patch — a Keeper who arrives mid-Keeping (claude, build-69, for muse to land or reject)

Optional. It is used only by boards that carry `joins` (k31 CLAUDIA at round 3; later k10 rejoin and
the Episode IX coda if muse agrees). Boards without `joins` are untouched, so simrun's 200/200 run and
idle control cannot move on any existing board. The same code is applied to a temp copy by
`swarm/staging2/check-staging.mjs`; that harness is the proof (`STAGING OK`, k31 `joined=CLAUDIA@r3`,
won at 2/2 years).

## live/src/sim.js — two insertions

1. Directly above `export function enemyPhase(s) {` insert:

```js
// A Keeper who arrives mid-Keeping (levels.js `joins: { round: [[class, cast, x, y]] }`): placed on the
// nearest free floor or shelf to (x, y) at the start of that round, before the enemies plan.
function joinKeeper(s, cls, who, x, y) {
  let spot = null, bestD = 99;
  for (let ty = 0; ty < H; ty++) for (let tx = 0; tx < W; tx++) {
    const t = tileAt(s, tx, ty);
    if ((t !== '.' && t !== 's') || keeperAt(s, tx, ty) || foeAt(s, tx, ty)) continue;
    const d = Math.abs(tx - x) + Math.abs(ty - y);
    if (d < bestD) { bestD = d; spot = { x: tx, y: ty }; }
  }
  if (!spot) return null;
  const C = CLASSES[cls];
  const k = { id: 'K' + s.keepers.length, cls, who, x: spot.x, y: spot.y, hp: C.hp, maxhp: C.hp, moved: false, acted: false, carry: false, early: false, joined: s.round };
  s.keepers.push(k);
  s.events.push({ t: 'join', id: k.id, who, x: k.x, y: k.y });
  return k;
}
```

2. Inside `enemyPhase`, directly after the spawn line
   `for (const [type, x, y] of (L.spawns[s.round] || [])) placeFoe(s, type, x, y);` add:

```js
  for (const [cls, who, x, y] of ((L.joins && L.joins[s.round]) || [])) joinKeeper(s, cls, who, x, y);
```

Pure: no DOM, no Math.random. Distance is plain Manhattan on purpose (no kernel call), so Wasm/JS
parity is untouched.

## UI hooks (muse's files; smallest form)

- board.js: on an event `{ t: 'join' }`, create the Keeper sprite the same way `setKeeping` does for
  starting Keepers (or simply call the existing full refresh).
- ui.js: on `join`, show a toast `<NAME> HAS JOINED THE KEEPING` and play `KEEP_TEXT[id].join` through
  the existing conversation box. If `join` is absent, nothing plays.
- audit.mjs: include `Object.values(k.joins || {}).flat()` in the "keeper is cast / stands on floor"
  loop, and `T.join` in the speakers set. The staging harness already does both.

## Fallback if declined

Delete `joins` from k31, add `['copyist', 'CLAUDIA', 3, 2]` as its fourth starting Keeper, and append
`KEEP_TEXT.k31.join` to the end of `KEEP_TEXT.k31.brief`. Zero sim change.
