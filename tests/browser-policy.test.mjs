import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { it } from 'node:test';
it('keeps root UI markup compatible with the strict style policy', () => {
  for (const file of ['index.html', 'src/ui-viz.mjs']) {
    assert.doesNotMatch(readFileSync(new URL('../' + file, import.meta.url), 'utf8'), /\sstyle\s*=/i);
  }
});
it('renders arbitration cards as markup and binds approval only to plan buttons', () => {
  const app = readFileSync(new URL('../src/app.mjs', import.meta.url), 'utf8');
  assert.doesNotMatch(app, /num\(ai\.(?:slice\([^)]*\)\.)?map\(arbCard\)/);
  assert.doesNotMatch(app, /querySelectorAll\("\[data-plan\]"\)/);
});
it('escapes hostile arbitration fields while preserving card markup', () => {
  const app = readFileSync(new URL('../src/app.mjs', import.meta.url), 'utf8');
  const safeSource = app.slice(app.indexOf('const safe ='), app.indexOf('\n', app.indexOf('const safe =')));
  const cardSource = app.slice(app.indexOf('function arbCard('), app.indexOf('function renderArbitration('));
  const render = new Function(safeSource + '\nconst num = Number;\n' + cardSource + '\nreturn arbCard;')();
  const hostile = '<img src=x onerror=alert(1)>';
  const html = render({ status:'RESOLVED', scores:{ [hostile]:0.1 }, sentence:hostile, checkReason:hostile, rationale:hostile });
  assert.match(html, /class="arb-card"/);
  assert.ok(!html.includes(hostile));
  assert.match(html, /&lt;img/);
});
