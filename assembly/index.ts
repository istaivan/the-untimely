// THE CARTEL LEDGER — House Phoebus' book-keeping of planned obsolescence.
//
// WHY THIS IS IN ASSEMBLYSCRIPT (the technique citation — see docs/POLYGLOT.md)
// In 1924 the Phoebus cartel of lamp makers agreed to hold bulb life to 1,000
// hours and fined members whose bulbs lasted longer. In this story that cartel
// is House Phoebus in the open. Its ledger is typed like a balance sheet: i32
// everywhere, no floats, no surprises — the dialect of an accountant who
// wants the same number tomorrow. pc_rebuys counts the replacements a life of
// use forces; pc_cartel_fine is the house fine for durability; pc_warranty_left
// is how much of a thing's permitted life remains, per mille.

export function pc_rebuys(lifeHours: i32, hoursPerYear: i32, years: i32): i32 {
  if (lifeHours <= 0 || hoursPerYear <= 0 || years <= 0) return 0;
  const used: i32 = hoursPerYear * years;
  return (used + lifeHours - 1) / lifeHours;
}

export function pc_cartel_fine(lifeHours: i32): i32 {
  if (lifeHours <= 1000) return 0;
  return ((lifeHours - 1000) / 100) * 25;
}

export function pc_warranty_left(ageHours: i32, lifeHours: i32): i32 {
  if (lifeHours <= 0 || ageHours >= lifeHours) return 0;
  if (ageHours <= 0) return 1000;
  return ((lifeHours - ageHours) * 1000) / lifeHours;
}
