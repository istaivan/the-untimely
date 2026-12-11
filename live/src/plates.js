// plates.js — the v0.90 visual-cortex era plates. Each episode plate is an anonymous
// photographic triptych (Near reference family, Proper Claudia, Proper Males), used as
// atmosphere in the gameplay side panel. They are not named-character likenesses: the
// 91-speaker portrait atlas remains the identity source for dialogue and Keeper cards.

export const EPISODE_PLATES = [
  { ep: 1, src: 'assets/img/plates/ep1.webp', label: 'RHODES · ALEXANDRIA', sources: ['near r1c1', 'proper-claudia-02 r1c1', 'males r1c3'] },
  { ep: 2, src: 'assets/img/plates/ep2.webp', label: 'ROME · CONSTANTINOPLE · BAGHDAD', sources: ['near r2c4', 'proper-claudia-02 r2c5', 'males r2c4'] },
  { ep: 3, src: 'assets/img/plates/ep3.webp', label: 'BAGHDAD · SONG CHINA', sources: ['near r3c3', 'proper-claudia-02 r2c3', 'males r3c3'] },
  { ep: 4, src: 'assets/img/plates/ep4.webp', label: 'KAIFENG · DIYARBAKIR · BAGHDAD', sources: ['near r3c5', 'proper-claudia-02 r3c6', 'males r3c5'] },
  { ep: 5, src: 'assets/img/plates/ep5.webp', label: 'SAMARKAND · MANI · ISTANBUL', sources: ['near r4c2', 'proper-claudia-02 r4c2', 'males r4c2'] },
  { ep: 6, src: 'assets/img/plates/ep6.webp', label: 'ROME · HANOVER · NOTTINGHAM', sources: ['near r4c4', 'proper-claudia-02 r4c4', 'males r4c4'] },
  { ep: 7, src: 'assets/img/plates/ep7.webp', label: 'VIENNA · LONG ISLAND · GENEVA', sources: ['near r5c1', 'proper-claudia-02 r5c1', 'males r5c1'] },
  { ep: 8, src: 'assets/img/plates/ep8.webp', label: 'LOMA · KYIV · THE HEM', sources: ['near r5c2', 'proper-claudia-02 r6c4', 'males r5c2'] },
  { ep: 9, src: 'assets/img/plates/ep9.webp', label: 'THE TRUE DATE · AD 2226', sources: ['near r6c5', 'proper-claudia-02 r5c3', 'males r6c5'] },
];

export function plateForEpisode(ep) {
  return EPISODE_PLATES[Math.max(1, Math.min(9, ep | 0)) - 1];
}

export function selfCheck() {
  return EPISODE_PLATES.length === 9
    && EPISODE_PLATES.every((p, i) => p.ep === i + 1 && p.src.endsWith(`ep${i + 1}.webp`) && p.sources.length === 3)
    && !JSON.stringify(EPISODE_PLATES).includes('Sara');
}
