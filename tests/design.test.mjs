import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(root, rel));

test('design context, self-hosted Plex faces and site logos are present', () => {
  for (const rel of ['PRODUCT.md', 'DESIGN.md', 'SURFACE-BRIEF.md', 'fonts/fonts.css']) {
    assert.ok(exists(rel), `нет файла ${rel}`);
  }
  for (const rel of ['fonts/OFL-ibm-plex-sans.txt', 'fonts/OFL-ibm-plex-mono.txt']) {
    assert.ok(exists(rel), `нет лицензии ${rel}`);
  }
  for (const rel of ['logos/mangalib.png', 'logos/slashlib.png', 'logos/hentailib.png']) {
    assert.ok(exists(rel), `нет логотипа ${rel}`);
    const header = fs.readFileSync(path.join(root, rel)).subarray(0, 4);
    assert.deepEqual([...header], [0x89, 0x50, 0x4e, 0x47], `${rel} должен быть PNG`);
  }

  const fontCss = read('fonts/fonts.css');
  assert.match(fontCss, /IBM Plex Sans/);
  assert.match(fontCss, /IBM Plex Mono/);
  assert.doesNotMatch(fontCss, /Unbounded/);
  assert.doesNotMatch(fontCss, /https?:\/\//, 'шрифты не должны тянуться из сети');
  const urls = [...fontCss.matchAll(/url\(([^)]+)\)/g)].map((m) => m[1].trim().replace(/^['"]|['"]$/g, ''));
  assert.equal(urls.length, 15, '5 начертаний × 3 подмножества');
  for (const dead of ['vietnamese', 'cyrillic-ext', 'greek']) {
    assert.doesNotMatch(fontCss, new RegExp(dead), `лишнее подмножество ${dead}`);
  }
  for (const url of urls) {
    assert.doesNotMatch(url, /^(https?:|data:)/, `внешний ресурс шрифта ${url}`);
    assert.ok(exists(path.join('fonts', url)), `нет файла шрифта ${url}`);
  }
});

test('official site palette drives the tokens and site theme blocks', () => {
  const css = read('app.css');
  assert.match(css, /--ground:\s*#0a0a0a/);
  assert.match(css, /--panel:\s*#1c1c1e/);
  assert.match(css, /--panel-2:\s*#252527/);
  assert.match(css, /--ink:\s*#f5f5f7/);
  assert.match(css, /--accent:\s*#ff9100/);
  assert.match(css, /:root\[data-site="slash"\]\s*\{[^}]*--accent:\s*#d81b60/);
  assert.match(css, /:root\[data-site="hentai"\]\s*\{[^}]*--accent:\s*#f44336/);
  assert.match(css, /--font-body:\s*"IBM Plex Sans"/);
  assert.match(css, /--font-mono:\s*"IBM Plex Mono"/);
  const html = read('app.html');
  assert.match(html, /<html lang="ru" data-site="manga">/);
  assert.match(html, /<img id="site-logo"[^>]+src="logos\/mangalib\.png"/);
  const app = read('app.js');
  assert.match(app, /logos\/slashlib\.png/);
  assert.match(app, /logos\/hentailib\.png/);
  assert.match(app, /dataset\.site = state\.siteKey/);
});

test('CSS avoids banned defaults and keeps colours in tokens', () => {
  const css = read('app.css');
  assert.doesNotMatch(css, /linear-gradient|radial-gradient|conic-gradient/i);
  assert.doesNotMatch(css, /backdrop-filter|filter:\s*blur/i);
  assert.doesNotMatch(css, /text-transform:\s*uppercase/i);
  assert.doesNotMatch(css, /border-left\s*:/i);
  assert.doesNotMatch(css, /border-radius:\s*999px/i);
  assert.doesNotMatch(css, /#0b1020|#7c8cff|#a78bfa/i, 'старая фиолетовая палитра осталась');
  assert.doesNotMatch(css, /transition:\s*all/i);
  assert.doesNotMatch(css, /transition:[^;]*\bwidth\b/i, 'ширина прогресса не анимируется');
  assert.doesNotMatch(css, /@keyframes/, 'на экране приложения нет входной анимации');
  const outsideRoot = css
    .replace(/:root\s*\{[^}]*\}/g, '')
    .replace(/:root\[data-site="[a-z]+"\]\s*\{[^}]*\}/g, '');
  assert.doesNotMatch(outsideRoot, /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|oklch\(/i, 'цвет вне токенов');
});

test('craft floor: focus, contrast, touch targets, motion and responsive states', () => {
  const css = read('app.css');
  assert.match(css, /html,\s*body\s*\{\s*overflow-x:\s*clip;\s*\}/);
  assert.match(css, /min-height:\s*40px/, 'контролы не меньше 40px');
  assert.match(css, /min-height:\s*44px/, 'строки глав не меньше 44px');
  assert.match(css, /grid-template-areas:\s*"check num name branch badge"/);
  assert.match(css, /grid-template-columns:\s*34px 112px minmax\(0, 1fr\) 150px 64px/);
  assert.match(css, /\.chapter-head\s*\{[^}]*color:\s*var\(--muted\)/);
  assert.match(css, /\.chapter-row:has\(\.chapter-check:checked\)/);
  assert.match(css, /\.chapter-row\.unavailable \.chapter-name/);
  assert.doesNotMatch(css, /\.chapter-row\.unavailable\s*\{[^}]*opacity/, 'закрытые главы гасим цветом, а не прозрачностью');
  assert.match(css, /input:not\(\[type="checkbox"\]\):focus-visible, select:focus-visible/);
  assert.match(css, /outline-color:\s*var\(--accent-text\)/);
  assert.match(css, /\.button:focus-visible\s*\{[^}]*outline:\s*2px solid var\(--accent-text\)/);
  assert.match(css, /\.button:active:not\(:disabled\)/);
  assert.match(css, /\.button:disabled\s*\{[^}]*opacity:\s*0\.55;[^}]*cursor:\s*not-allowed;/);
  assert.match(css, /\.action-gap\s*\{[^}]*width:\s*28px/);
  assert.match(css, /font-variant-numeric:\s*tabular-nums/);
  assert.match(css, /@media \(max-width:\s*760px\)/);
  assert.match(css, /@media \(prefers-reduced-motion:\s*reduce\)/);
  assert.match(css, /::selection/);
  assert.match(css, /caret-color/);
  assert.match(css, /scrollbar-color/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /\.matrix__cell\.is-on/);
  assert.match(css, /\.matrix__cell\.is-closed/);
});

test('markup has no inline styles or template noise', () => {
  const html = read('app.html');
  const js = read('app.js');
  assert.doesNotMatch(html, /\son[a-z]+\s*=/i, 'inline-обработчики запрещены CSP');
  assert.doesNotMatch(html, /\sstyle\s*=/i, 'style-src self запрещает inline-стили');
  assert.match(html, /href="fonts\/fonts\.css"/, 'локальные шрифты должны подключаться до app.css');
  assert.match(html, /<meta name="description"/, 'нужно описание страницы');
  assert.doesNotMatch(html, /class="[^"]*\bcard\b/i, 'карточки как контейнеры убраны');
  assert.doesNotMatch(html, /01\s*\/\s*02|02\s*\/\s*03/, 'декоративные номеры секций убраны');
  assert.doesNotMatch(html, /·|↗|→/, 'шаблонные точки и стрелки убраны');
  assert.doesNotMatch(js, /·|↗/, 'шаблонные точки и стрелки убраны из динамического текста');
});

test('design docs describe the committed world', () => {
  const design = read('DESIGN.md');
  const brief = read('SURFACE-BRIEF.md');
  const product = read('PRODUCT.md');
  assert.match(design, /Tracking Entry/i);
  assert.match(design, /Impeccable/i);
  assert.match(design, /Operate|задач/i);
  assert.match(design, /IBM Plex Sans/);
  assert.match(design, /#ff9100/);
  assert.match(brief, /Tracking Entry/i);
  assert.match(brief, /Operate/);
  for (const doc of [design, product, brief]) {
    assert.match(doc, /HentaiLib/, 'HentaiLib должен быть в описании продукта');
  }
  // Документация должна ссылаться на то, что действительно есть в репозитории.
  assert.doesNotMatch(design, /preview\.html/, 'preview.html в репозитории нет');
  assert.doesNotMatch(design, /npx impeccable/, 'проверку нельзя воспроизвести без зависимостей');
  assert.match(design, /node --test tests\/\*\.test\.mjs/);
});
