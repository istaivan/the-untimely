const ST = await import('../../../live/src/story.js');
const LV = await import('../../../live/src/levels.js');
const ids = LV.SIDE_KEEPINGS.filter((k) => +k.id.slice(1) >= 82).map((k) => k.id);
let addr = 0, name = 0;
const samples = [];
for (const id of ids) {
  const leaf = ST.LEAVES[id];
  const body = leaf.text.split(' Filed in the Deeper Chronicle')[0];
  const first = leaf.by.split(/[ ,(]/)[0];
  const secondPerson = /\b(you|your|yours|buddy|Madam|Professor|Herr|Mrs\.|Admiral|Commander|Lady|Sister|gentle)\b/i.test(body);
  const names = body.includes(leaf.by) || body.includes(first);
  if (secondPerson) addr++;
  if (names) name++;
  if (secondPerson && samples.length < 3) samples.push(id + ': ' + body.slice(0, 150));
}
console.log('bodies with 2nd-person address', addr + '/40');
console.log('bodies naming the byline token', name + '/40');
console.log(samples.join('\n'));
