// Run in the project folder:  node --test
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const vm = require('node:vm');
const { parseEvent, dayKey } = require('./briefing.js');

const source = fs.readdirSync(__dirname)
  .filter(f => f.endsWith('.js') && !f.endsWith('.test.js'))
  .map(f => fs.readFileSync(`${__dirname}/${f}`, 'utf8')).join('\n');
// pull a one-line definition out of the source and evaluate it
const get = name => vm.runInNewContext(source.match(new RegExp(`^const ${name}=.*$`, 'm'))[0] + `\n${name}`);

test('safe adds https only when missing', () => {
  const safe = get('safe');
  assert.equal(safe('example.com'), 'https://example.com');
  assert.equal(safe('http://a.b'), 'http://a.b');
  assert.equal(safe('javascript:alert(1)'), 'https://javascript:alert(1)');
});

test('esc neutralises HTML', () => {
  assert.doesNotMatch(get('esc')('<img src="x">'), /[<>"]/);
});

test('weather codes map to a sky', () => {
  const kind = get('kind');
  assert.deepEqual([0, 2, 45, 61, 73, 95].map(kind), ['clear', 'cloudy', 'fog', 'rain', 'snow', 'storm']);
});

test('typed events', () => {
  const now = new Date(2026, 11, 31, 10, 0);
  const e = parseEvent('add a meeting tomorrow at 5', now);
  assert.equal(e.title, 'meeting');
  assert.equal(dayKey(e.start), '2027-01-01');
  assert.equal(e.start.getHours(), 17);
  assert.equal(parseEvent('add call today at 12am', now).start.getHours(), 0);
  assert.equal(parseEvent('add call today at 13pm', now), null);
  assert.equal(parseEvent('buy milk', now), null);
});