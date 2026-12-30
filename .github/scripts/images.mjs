// Builds the fixed images: header, game banner, pipeline and buttons.
// Run by hand after changing text: node .github/scripts/images.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { themes, text, svg } from './theme.mjs';

const OUT = new URL('../../assets/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const save = (name, body) => writeFileSync(new URL(`${name}.svg`, OUT), body);

function header(t) {
  // The drawing is the load balancer project: one server crashes and the others take its requests.
  const servers = [[62, true], [122, false], [182, true]].map(([y, up]) =>
    `<path d="M612 140C646 140 640 ${y + 18} 676 ${y + 18}" fill="none" stroke="${up ? t.accent : t.gap}" stroke-width="2.5"${up ? '' : ' stroke-dasharray="6 5"'}/>`
    + `<rect x="676" y="${y}" width="124" height="36" rx="8" fill="${t.surface}" stroke="${up ? t.border : t.gap}" stroke-width="${up ? 1 : 2}"${up ? '' : ' stroke-dasharray="6 4"'}/>`
    + `<circle cx="694" cy="${y + 18}" r="5" fill="${up ? t.accent : t.gap}"/>`
    + text(708, y + 23, 14, t.ink, up ? 'server up' : 'crashed', 'font-weight="600"')).join('\n');
  return svg(840, 280, 'Aayush Modi. I build AI apps and backend systems. Software, AI/ML and data, with research in human-computer interaction (HCI).',
    'Beside the text is a drawing of three servers. One has crashed, and 0 of 4,500 requests were lost in the test.',
    `<rect x="1" y="1" width="838" height="278" rx="16" fill="${t.card}" stroke="${t.border}"/>
<rect x="40" y="46" width="44" height="5" rx="2.5" fill="${t.accent}"/>
${text(40, 104, 46, t.ink, 'Aayush Modi', 'font-weight="700"')}
${text(40, 150, 25, t.ink, 'I build AI apps and backend systems', 'font-weight="600"')}
${text(40, 188, 19, t.accent, 'Software  \u00b7  AI/ML  \u00b7  Data', 'font-weight="600"')}
${text(40, 224, 18, t.ink2, 'Research interest: human-computer interaction (HCI)')}
${text(40, 248, 18, t.ink2, 'and when people should trust AI')}
<circle cx="596" cy="140" r="16" fill="#d4ff3d" stroke="${t.accent}" stroke-width="1.5"/><path d="M590 140h11M597 135l5 5-5 5" fill="none" stroke="#0a0a0a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
${servers}
${text(800, 248, 14, t.ink2, '0 of 4,500 requests lost', 'text-anchor="end"')}`);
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

const icons = {
  page: '<path d="M4 1h7l4 4v12H4z"/><path d="M7 9h5M7 13h5"/>',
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
  const w = Math.round(label.length * 7.7 + (label.length < 7 ? 70 : 64));
  const [fill, stroke, ink] = kind === 'main' ? ['#d4ff3d', '#3f6212', '#0a0a0a'] : ['#161616', '#6b6b66', '#f2f1ec'];
  save(`btn-${name}`, svg(w, 40, label, 'Button', `<rect x="1" y="1" width="${w - 2}" height="38" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
<g transform="translate(15 11)" fill="none" stroke="${ink}" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round">${icons[icon]}</g>
${text(43, 26, 16, ink, label, 'font-weight="600"')}`));
}

for (const [name, t] of Object.entries(themes)) {
  save(`header-${name}`, header(t));
  save(`game-${name}`, game(t));
  save(`pipeline-${name}`, pipeline(t));
}
button('play', 'Play the game', 'play', 'main');
button('research', 'See my research', 'search', 'main');
button('projects', 'See my projects', 'code', 'main');
button('website', 'My website', 'globe', 'main');
button('resume', 'Resume', 'page');
button('email', 'Email me', 'mail');
button('scholar', 'Google Scholar', 'cap');
button('linkedin', 'LinkedIn', 'people');
button('orcid', 'ORCID', 'badge');
button('code', 'Code', 'code');
button('demo', 'Live demo', 'play', 'main');
button('paper', 'Read the paper', 'cap', 'main');
console.log('images saved');
