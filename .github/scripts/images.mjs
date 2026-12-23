// Builds the fixed images: header, game banner, pipeline, results chart and buttons.
// Run by hand after changing text: node .github/scripts/images.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { themes, text, svg } from './theme.mjs';

const OUT = new URL('../../assets/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const save = (name, body) => writeFileSync(new URL(`${name}.svg`, OUT), body);

function header(t) {
  const px = 590, py = 34, pw = 206, ph = 212;
  const widths = [150, 166, 132, null, 158, 120, 162];
  const lines = widths.map((w, i) => {
    const y = py + 32 + i * 24;
    if (w !== null) return `<rect x="${px + 20}" y="${y}" width="${w}" height="8" rx="4" fill="${t.line}"/>`;
    return `<rect x="${px + 14}" y="${y - 8}" width="178" height="24" rx="6" fill="${t.surface}" stroke="${t.gap}" stroke-width="2" stroke-dasharray="6 4"/>`
      + text(px + 103, y + 9, 14, t.ink, 'nothing found here', 'text-anchor="middle" font-weight="600"');
  }).join('\n');
  // The scan runs twice and stops within 5 seconds. It does not run when motion is reduced.
  const style = `<style>
.scan { opacity: 0; }
@media (prefers-reduced-motion: no-preference) { .scan { animation: scan 2.4s ease-in-out 2; } }
@keyframes scan { 0% { transform: translateY(0); opacity: 0; } 12% { opacity: .22; } 88% { opacity: .22; } 100% { transform: translateY(172px); opacity: 0; } }
</style>`;
  return svg(840, 280, 'Aayush Modi. How do people decide whether to trust an AI answer?',
    'Beside the text is a drawing of a document with one missing line, marked: nothing found here.',
    `${style}
<rect x="1" y="1" width="838" height="278" rx="16" fill="${t.card}" stroke="${t.border}"/>
<rect x="40" y="46" width="44" height="5" rx="2.5" fill="${t.accent}"/>
${text(40, 104, 46, t.ink, 'Aayush Modi', 'font-weight="700"')}
${text(40, 152, 25, t.ink, 'How do people decide whether', 'font-weight="600"')}
${text(40, 184, 25, t.ink, 'to trust an AI answer?', 'font-weight="600"')}
${text(40, 222, 18, t.ink2, 'I build and test AI systems. Next, I will study')}
${text(40, 247, 18, t.ink2, 'how people decide when to trust them.')}
<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="10" fill="${t.surface}" stroke="${t.border}"/>
${lines}
<rect class="scan" x="${px + 8}" y="${py + 8}" width="${pw - 16}" height="24" rx="6" fill="${t.wash}"/>`);
}

function game(t) {
  const rounds = ['Round 1', 'Round 2', 'Round 3'];
  const chips = rounds.map((r, i) => {
    const x = 430 + i * 126;
    return `<rect x="${x}" y="46" width="112" height="44" rx="22" fill="${t.surface}" stroke="${t.accent}" stroke-width="2"/>`
      + text(x + 56, 74, 17, t.ink, r, 'text-anchor="middle" font-weight="600"');
  }).join('\n');
  return svg(840, 136, 'Trust or check? A game in three rounds.', 'Three markers show round 1, round 2 and round 3.',
    `<rect x="1" y="1" width="838" height="134" rx="16" fill="${t.card}" stroke="${t.border}"/>
${text(40, 62, 28, t.ink, 'Can you tell when', 'font-weight="700"')}
${text(40, 96, 28, t.ink, 'an AI is wrong?', 'font-weight="700"')}
${chips}`);
}

function pipeline(t) {
  const box = (x, y, w, h, a, b) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${t.card}" stroke="${t.border}"/>`
    + text(x + w / 2, y + h / 2 - 5, 18, t.ink, a, 'text-anchor="middle" font-weight="600"')
    + text(x + w / 2, y + h / 2 + 19, 16, t.ink2, b, 'text-anchor="middle"');
  const head = (x, y) => `<path d="M${x - 10} ${y - 6}L${x} ${y}L${x - 10} ${y + 6}" fill="none" stroke="${t.ink2}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
  return svg(840, 220, 'How my system works, and where evidence disappears',
    'A local model reads the record. If it finds a passage it sends notes to a cloud model. If it finds nothing it sends no notes. The cloud model writes a fluent answer either way, so the person may not know to check.',
    `<rect x="1" y="1" width="838" height="218" rx="16" fill="${t.surface}" stroke="${t.border}"/>
${box(28, 70, 186, 80, 'Local model', 'reads the record')}
${box(372, 70, 196, 80, 'Cloud model', 'writes the answer')}
${box(626, 70, 186, 80, 'You', 'know to check?')}
<path d="M214 92H366" stroke="${t.accent}" stroke-width="2.5" fill="none"/>${head(368, 92)}
<path d="M214 130H366" stroke="${t.gap}" stroke-width="2.5" stroke-dasharray="7 5" fill="none"/>${head(368, 130)}
<path d="M568 110H620" stroke="${t.ink2}" stroke-width="2" fill="none"/>${head(622, 110)}
${text(292, 56, 16, t.ink, 'found a passage:', 'text-anchor="middle"')}${text(292, 77, 16, t.ink, 'sends notes', 'text-anchor="middle"')}
${text(292, 158, 16, t.ink, 'found nothing:', 'text-anchor="middle"')}${text(292, 179, 16, t.ink, 'sends no notes', 'text-anchor="middle"')}
${text(470, 190, 16, t.ink2, 'sounds sure either way', 'text-anchor="middle"')}`);
}

function results(t) {
  const rows = [['Cloud model, reads the full record', 82], ['My system, 27B model on a lab machine', 74], ['My system, 4B model on a laptop', 48]];
  const x0 = 40, w = 690, max = 91, top = 108, step = 66, h = 22, r = 4;
  const X = (v) => x0 + (v / max) * w;
  const body = rows.map(([label, v], i) => {
    const y = top + i * step, x1 = X(v);
    return text(x0, y, 18, t.ink, label)
      + `<path d="M${x0} ${y + 10}H${x1 - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + 10 + h - r}a${r} ${r} 0 0 1 -${r} ${r}H${x0}Z" fill="${t.accent}"/>`
      + text(x1 + 10, y + 28, 20, t.ink, v, 'font-weight="700"');
  }).join('\n');
  const yb = top + rows.length * step - 22;
  return svg(840, 320, 'Right answers on the 91 questions that need the patient record',
    'Cloud model reading the full record: 82 of 91. My system with a 27B model on a lab machine: 74 of 91. My system with a 4B model on a laptop: 48 of 91. Basic setup, before any review step.',
    `<rect x="1" y="1" width="838" height="318" rx="16" fill="${t.surface}" stroke="${t.border}"/>
${text(x0, 42, 22, t.ink, 'Right answers, out of 91 questions that need the record', 'font-weight="700"')}
${text(x0, 68, 16, t.ink2, 'Basic setup, before any review step. One run each.')}
<line x1="${X(91)}" y1="${top + 4}" x2="${X(91)}" y2="${yb}" stroke="${t.ink2}" stroke-width="1.5" stroke-dasharray="6 4"/>
${text(X(91), yb + 22, 15, t.ink2, 'All 91', 'text-anchor="middle"')}
${text(x0, yb + 22, 15, t.ink2, '0')}
${body}`);
}

const icons = {
  globe: '<circle cx="9" cy="9" r="8"/><ellipse cx="9" cy="9" rx="3.6" ry="8"/><path d="M1 9h16"/>',
  mail: '<rect x="1" y="3" width="16" height="12" rx="2"/><path d="M1.5 4.5L9 10l7.500-5.500"/>',
  cap: '<path d="M9 3L1 7l8 4 8-4z"/><path d="M4 9v4c2.500 2 7.500 2 10 0V9"/>',
  people: '<circle cx="6" cy="6" r="3"/><path d="M1 16c0-6 10-6 10 0"/><path d="M12 3.500a3 3 0 0 1 0 5M13.500 11c2.200.6 3.500 2.400 3.500 5"/>',
  badge: '<rect x="2" y="1" width="14" height="16" rx="2"/><circle cx="9" cy="7" r="2.500"/><path d="M5 14c0-4 8-4 8 0"/>',
  code: '<path d="M6 4L1 9l5 5M12 4l5 5-5 5"/>',
  play: '<path d="M4 2l11 7-11 7z"/>',
  search: '<circle cx="7.500" cy="7.500" r="5.500"/><path d="M12 12l5 5"/>',
};
// One button design that reads well on light and dark pages.
function button(name, label, icon, kind) {
  const w = Math.round(label.length * 7.7 + 64);
  const [fill, stroke] = kind === 'main' ? ['#2370cd', '#2370cd'] : ['#3d4650', '#6b7682'];
  save(`btn-${name}`, svg(w, 40, label, 'Button', `<rect x="1" y="1" width="${w - 2}" height="38" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
<g transform="translate(15 11)" fill="none" stroke="#ffffff" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round">${icons[icon]}</g>
${text(43, 26, 16, '#ffffff', label, 'font-weight="600"')}`));
}

for (const [name, t] of Object.entries(themes)) {
  save(`header-${name}`, header(t));
  save(`game-${name}`, game(t));
  save(`pipeline-${name}`, pipeline(t));
  save(`results-${name}`, results(t));
}
button('play', 'Play the game', 'play', 'main');
button('research', 'See my research', 'search', 'main');
button('projects', 'See my projects', 'code', 'main');
button('website', 'Website', 'globe');
button('email', 'Email me', 'mail');
button('scholar', 'Google Scholar', 'cap');
button('linkedin', 'LinkedIn', 'people');
button('orcid', 'ORCID', 'badge');
button('code', 'Code', 'code');
button('demo', 'Live demo', 'play', 'main');
button('paper', 'Read the paper', 'cap', 'main');
console.log('images saved');
