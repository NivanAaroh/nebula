// Run once in the project folder (after committing):  node setup.mjs
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const src = fs.readFileSync('app.js', 'utf8');
// [file, text that starts its first line], in the original order
const parts = [
  ['core.js', null],
  ['launcher.js', '// Inside the Android app the list'],
  ['search.js', 'function search(v){'],
  ['ui.js', 'const ART={note:'],
  ['widgets.js', "let wx='Set a city"],
  ['suggest.js', 'let sugN=0'],
  ['settings.js', "let stab='General';"],
  ['effects.js', 'var par={x:0,y:0};'],
  ['notes.js', '// Multi-note workspace'],
  ['minimal.js', '// ---- From Homelauncher Nebula'],
  ['universal.js', '// ---- Universal search:'],
];
const at = parts.map(([file, mark]) => {
  if (!mark) return 0;
  const i = src.indexOf('\n' + mark);
  if (i < 0) throw new Error(`Marker for ${file} not found. Nothing changed.`);
  return i + 1;
});
at.forEach((v, i) => { if (i && v <= at[i - 1]) throw new Error('Markers out of order. Nothing changed.'); });

parts.forEach(([file], i) => {
  if (fs.existsSync(file)) throw new Error(`${file} already exists. Nothing more changed.`);
  fs.writeFileSync(file, src.slice(at[i], at[i + 1]));
});
for (const [file] of parts) execFileSync(process.execPath, ['--check', file], { stdio: 'inherit' });

const files = [...parts.map(p => p[0]), 'briefing.js'];
const patch = (name, from, to) => {
  const text = fs.readFileSync(name, 'utf8');
  if (!from.test(text)) throw new Error(`Could not update ${name}`);
  fs.writeFileSync(name, text.replace(from, to));
};
patch('index.html', /<script src="app\.js"><\/script>/, files.map(f => `<script src="${f}"></script>`).join('\n  '));
patch('sw.js', /'app\.js',/, files.map(f => `'${f}',`).join('\n  '));
patch('sw.js', /neb-v(\d+)/, (_, n) => `neb-v${+n + 1}`);
// show the briefing on the simple home screen too
patch('widgets.js', /w\.id==='clock'\|\|/, "w.id==='clock'||w.id==='brief'||");
// the card must be known before the first render, or its position is lost on every reload
patch('core.js', /google:'Google today'\};/, "google:'Google today',brief:'Daily briefing'};");
patch('core.js', /'google': '(M5 5h14v15H5z[^']*)'\};/, (_, d) => `'google': '${d}', 'brief': '${d}'};`);
patch('widgets.js', /google:\(\)=>window\.gview\?\.\(\)\|\|'Loading\.',/, m => m + "\n brief:()=>window.briefBody?.()||'Loading.',");
// same problem for the existing Storage card, which storage.js registers late
patch('widgets.js', /filter\(w=>W\[w\.id\]\)/, "filter(w=>W[w.id]||w.id==='storage'&&OS!=='desktop')");
patch('widgets.js', /shown=L\(\)\.filter\(w=>w\.on&&/, "shown=L().filter(w=>w.on&&W[w.id]&&");
fs.renameSync('app.js', 'app.js.bak');
console.log('Done. Modules:', files.join(', '));