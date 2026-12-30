// Shared colors and helpers for the profile images.
export const FONT = `font-family="system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif"`;

export const themes = {
  light: { card: '#f2f1ec', border: '#d6d5cc', surface: '#ffffff', ink: '#0a0a0a', ink2: '#5c5c58', line: '#cfcec6', accent: '#3f6212', wash: '#d4ff3d', base: '#b8b7ae', gap: '#c2410c' },
  dark: { card: '#161616', border: '#3a3a37', surface: '#0a0a0a', ink: '#f2f1ec', ink2: '#a3a39d', line: '#4a4a47', accent: '#d4ff3d', wash: '#d4ff3d', base: '#4a4a47', gap: '#ff8a4c' },
};

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const text = (x, y, size, fill, value, extra = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${FONT} ${extra}>${esc(value)}</text>`;

export const svg = (w, h, title, desc, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d">
<title id="t">${esc(title)}</title>
<desc id="d">${esc(desc)}</desc>
${body}
</svg>
`;
