import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { load } from 'cheerio';

const data = JSON.parse(readFileSync('src/data/versets-du-jour.json', 'utf8'));
assert(data.length > 200);
assert.equal(data.length, new Set(data.map(v => v.reference)).size);
assert.equal(data.length, new Set(data.map(v => v.texte)).size);
const $ = load(readFileSync('dist/index.html', 'utf8'));
assert.equal($('.daily-verse').length, 1);
assert.equal($('.daily-verse h2').text(), 'Le verset du jour');
assert.match($('.page-heading .scripture').text(), /Jean 17:21/);
assert.deepEqual(JSON.parse($('.daily-verse').attr('data-verses')), data);
const script = $('script').toArray().map(el => $(el).html()).find(s => s?.includes('let displayedDay'));
assert(script);
let time = Date.parse('2026-12-20T22:59:50Z');
class MockDate extends Date { constructor() { super(time); } }
const elements = { 'daily-verse-text': {}, 'daily-verse-reference': {} };
let refresh;
const document = {
  querySelector: () => ({ dataset: { verses: JSON.stringify(data) } }),
  getElementById: id => elements[id],
  addEventListener: () => {}
};
runInNewContext(script, { Date: MockDate, Intl, JSON, Math, Number, document, setInterval: fn => { refresh = fn; } });
const current = () => elements['daily-verse-reference'].textContent;
const first = current();
refresh(); assert.equal(current(), first);
time += 20_000; refresh(); assert.notEqual(current(), first);
const seen = new Set([current()]);
for (let i=1; i<data.length; i++) {
  time += 86400000; refresh();
  assert(!seen.has(current()));
  seen.add(current());
}
time += 86400000; refresh();
assert(seen.has(current()));
console.log(data.length+' versets : cycle complet, stabilité et minuit à Paris vérifiés.');
