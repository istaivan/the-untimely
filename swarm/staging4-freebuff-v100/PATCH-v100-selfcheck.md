# v1.00 selfCheck patches (for Gemini, the primary — staging only, not applied)

Freebuff found these by reading `live/src/main.js` against the live data. All are one-line changes;
none touch gameplay. The two count assertions will fail `selfCheck` and therefore `smoke`/battery as
the tree stands.

## 1. `live/src/main.js:744` — leaves count

```js
// now (false: 77 leaves vs 43 + 28 = 71)
add('leaves', Object.keys(LEAVES).length === KEEPINGS.length + 28, Object.keys(LEAVES).length + ` (${KEEPINGS.length} canonical + 28 chronicle)`);

// proposed
add('leaves', Object.keys(LEAVES).length === KEEPINGS.length + SIDE_KEEPINGS.length, Object.keys(LEAVES).length + ` (${KEEPINGS.length} canonical + ${SIDE_KEEPINGS.length} chronicle)`);
```

`SIDE_KEEPINGS` is already imported in `main.js` (check the import at the top; if not, add it to the
existing `./levels.js` import).

## 2. `live/src/main.js:760` — chronicle count

```js
// now (false: 34 side Keepings)
add('chronicle_autopilot', !sideLost.length && SIDE_KEEPINGS.length === 28 && CHRONICLE_EPISODES.length === 21, `${28 - sideLost.length}/28 errands kept · 0 years by design · lost: ${sideLost.join(',') || 'none'}`);

// proposed
add('chronicle_autopilot', !sideLost.length && SIDE_KEEPINGS.length === 34 && CHRONICLE_EPISODES.length === 21, `${SIDE_KEEPINGS.length - sideLost.length}/${SIDE_KEEPINGS.length} errands kept · 0 years by design · lost: ${sideLost.join(',') || 'none'}`);
```

If you would rather not hard-code 34 again, use `SIDE_KEEPINGS.length >= 34`.

## 3. `live/src/main.js:753` — endgame_war scene list

```js
// now
['investiture', 'reveal', 'counsel', 'warOpen', 'assault', 'parley', 'sarafile', 'signed'].every(...)

// proposed (add the seven v1.00 strips)
['investiture', 'reveal', 'counsel', 'warOpen', 'assault', 'parley', 'sarafile', 'signed',
 'lesserRobes', 'rimRescue', 'anointing', 'hqVisit', 'vaultRescue', 'bazaarMilk', 'belatedHandoff'].every(...)
```

and change the message's `eight war scenes` to `fifteen war scenes`.

## 4. `live/src/main.js:447` — the visible anachronism

```js
// now
await warScene('followers-lesser-robes', ['THE FOLLOWERS · ACROSS SIX CENTURIES', 'THE LESSER ROBES OF THE KEEPING'], 'lesserRobes');

// proposed
await warScene('followers-lesser-robes', ['THE FOLLOWERS · ACROSS TWO THOUSAND YEARS', 'THE LESSER ROBES OF THE KEEPING'], 'lesserRobes');
```

The scene's own first line is "Across two thousand years…", and the followers run Rhodes 88 BC →
Station Punctual 2019 (~2,100 years). Also update the two credit/lore mentions of "six centuries of
followers" in `live/src/story.js:2011` and `:2013` and the `borrowed.js:67` variant, to "two thousand
years".

## 5. Jonathan voice gate: 43, not 50

The delegation says "Jonathan voice count >= 50"; the tree has **43 `jon-*` clips / 46 files** and
`borrowed.js` documents "43 new (46 total)". Either:
- accept 46 as the gate (recommended — matches the provenance prose), or
- commission the missing 7 clips before ship.

Do not leave the probe's 50-gate text in the checklist without deciding; a red gate on ship day costs
more than a corrected number.

## 6. Optional editorial: the `jon-sun-*` allocation

Nine Sun Tzu maxims are on Jonathan. Sun Tzu is Sara's doctrine and Claudia's register. The Belated
voice is staircase wit + Latinate slang, not military aphorism. Consider keeping one as a joke and
moving the rest to Claudia/Sara barks (the clips already exist; this is a `story.js` speaker swap, not
new audio). Not ship-blocking.
