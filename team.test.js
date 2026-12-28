const test = require('node:test'), assert = require('node:assert');
const { ITEMS, focus, parse, compare, show } = require('./public/team.js');
test('ten items in five pairs', () => { assert.equal(ITEMS.length, 10); assert.equal(new Set(ITEMS.map(i => i.area)).size, 5); });
test('puts No before Partly and limits to two', () => {
  const r = focus('YPYNYYDYYN'); assert.deepEqual(r.work, [3, 9]); assert.equal(r.more, 1); assert.deepEqual(r.ask, [6]); assert.equal(r.keep.length, 6);
});
test('all yes has nothing to work on', () => assert.deepEqual(focus('YYYYYYYYYY').work, []));
test('reads shown codes and reports bad ones', () => {
  const p = parse(show('YPYNYYDYYN') + '\n ypynyydyyn \n\nYYY'); assert.deepEqual(p.good, ['YPYNYYDYYN', 'YPYNYYDYYN']); assert.deepEqual(p.bad, ['YYY']);
});
test('widest gaps first; not sure is ignored', () => {
  const r = compare(['PYNDYYYYYY', 'YNNYYYYYYY']); assert.deepEqual(r.differ.map(x => x.i), [1, 0]); assert.deepEqual(r.low.map(x => x.i), [2]);
});
