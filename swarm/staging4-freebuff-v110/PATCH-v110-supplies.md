# v1.10 — Field Supplies: two of four are dead (exact patch)

**File:** `live/src/sim.js` (Gemini's lane — Freebuff did not edit it).
**Severity:** release-blocking for the v1.10 promise "functional TTRPG Field Supplies earned from all 81 side errands".
**Found by:** `swarm/staging4-freebuff-v110/probe-v110.mjs` (`field-supplies`, 13-check gate).

## The bug (two causes, both confirmed by Codex's independent repro)

### 1. Foes are matched on a field they never have

Foes are created with **`res`** (resolve), not `hp`:

```js
// sim.js:266
const f = { id: 'E' + s.nextFoe++, type, x, y, res: FOES[type].res, intent: null, cancelled: -1, born: s.round };
```

`useSupply` looks for `hp`:

```js
// sim.js:611 (LAMP OIL)
const target = s.foes.find((f) => f.hp > 0);
if (!target) return false;
// sim.js:626 (ODO-TONIC)
const idx = s.foes.findIndex((f) => f.hp > 0 && f.type !== 'sara');
if (idx < 0) return false;
```

No foe ever has `hp`, so both branches always return `false`.

### 2. The tonic credits a counter nobody reads

```js
// sim.js:629 (inside the tonic branch)
s.converted = (s.converted || 0) + 1;
```

There is no `s.converted`; the result and the score read **`s.stats.converted`** (`sim.js:344`, `:489`, `:491`).
So even once the foe is found, the conversion is invisible to the score and the Hall.

## Evidence (fresh `k1`, seed 20261207)

```
foes: [{"id":"E1","type":"torch","res":2,...},{"id":"E2","type":"torch","res":2,...}]
useSupply(k1,'lamp')  === false
useSupply(k1,'tonic') === false
```

INK FLASK and EVER-BISCUIT pass (they target shelves and Keepers, which do carry `hp`).
The charge is **not** consumed on failure — `main.js:278` pops the undo snapshot and returns before
`sup[kind] -= 1` — so this is a dead button with a "No valid target…" toast, not lost inventory.
It is invisible to the battery: no `selfCheck` row and no smoke check calls `useSupply`.

## The patch (two tokens)

```diff
   if (kind === 'lamp') {
-    const target = s.foes.find((f) => f.hp > 0);
+    const target = s.foes.find((f) => f.res > 0);
     if (!target) return false;
     target.stun = Math.max(target.stun || 0, 2);
     target.intent = null;
     s.events.push({ type: 'prebut', x: target.x, y: target.y, text: 'LAMP OIL: STUNNED' });
     return true;
   }
@@
   if (kind === 'tonic') {
-    const idx = s.foes.findIndex((f) => f.hp > 0 && f.type !== 'sara');
+    const idx = s.foes.findIndex((f) => f.res > 0 && f.type !== 'sara');
     if (idx < 0) return false;
@@
-    s.converted = (s.converted || 0) + 1;
+    s.stats.converted++;
```

## Also patch the blind spot

Add a `selfCheck` row so the battery can never miss this again (suggested placement: after
`midi_visualiser`, `live/src/main.js:802`):

```js
const sup = S.newKeeping('k1', 20261207);
add('field_supplies', ['ink', 'lamp', 'biscuit', 'tonic'].every((k) => S.useSupply(sup, k)),
  'all four Field Supplies act on a real board');
```

(`k1` opens with two `res`-carrying torches, an empty shelf and living Keepers, so all four return true.)

## After the patch

Run the gate:

```
node swarm/staging4-freebuff-v110/probe-v110.mjs
```

Expected: `13/13 ok`. Re-run `node tools/smoke.mjs` only if the `selfCheck` row is added
(it adds a line to the self-check output, which is safe; the row count in smoke is not pinned).
The probe's tonic branch now also asserts the conversion is credited to `s.stats.converted`.
