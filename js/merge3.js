// Three-way merge of one synced record: `base` is the copy this device last got from (or sent to) the account,
// `mine` is this device's copy now, `theirs` is what the account holds now (another device changed it).
// Each part keeps whichever side changed it, so edits to different bowlers, balls or shots on two devices both survive.
// Objects merge key by key, lists of { id } items merge item by item, lists of plain values (ids) as sets.
// When both sides changed the same value differently, this device wins.
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const idList = v => Array.isArray(v) && v.every(x => isObj(x) && x.id != null);
const plainList = v => Array.isArray(v) && v.every(x => x === null || typeof x !== 'object');

export function merge3(base, mine, theirs) {
  if (same(mine, base) || same(mine, theirs)) return theirs;
  if (same(theirs, base)) return mine;
  if (isObj(mine) && isObj(theirs)) {
    const b = isObj(base) ? base : {}, out = {};
    for (const k of new Set([...Object.keys(theirs), ...Object.keys(mine)])) {
      const v = merge3(b[k], mine[k], theirs[k]);
      if (v !== undefined) out[k] = v;                     // undefined: deleted on one side, untouched on the other
    }
    return out;
  }
  if (idList(mine) && idList(theirs)) {
    const byId = l => new Map((idList(l) ? l : []).map(x => [String(x.id), x])), b = byId(base), m = byId(mine), t = byId(theirs);
    const ids = [...new Set([...t.keys(), ...m.keys()])];  // the account's order, then items added here
    return ids.map(id => merge3(b.get(id), m.get(id), t.get(id))).filter(v => v !== undefined);
  }
  if (plainList(mine) && plainList(theirs)) {
    const b = new Set(plainList(base) ? base : []), m = new Set(mine), t = new Set(theirs);
    return [...new Set([...theirs, ...mine])].filter(v => (m.has(v) || !b.has(v)) && (t.has(v) || !b.has(v)));
  }
  return mine;
}
