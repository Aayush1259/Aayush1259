// Shared colors and helpers for the profile images.
export const FONT = `font-family="system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif"`;

export const themes = {
  light: { card: '#f6f8fa', border: '#d1d9e0', surface: '#ffffff', ink: '#191919', ink2: '#57606a', line: '#c2c9d1', accent: '#257de0', wash: '#257de0', base: '#c2c2c2', gap: '#f47230' },
  dark: { card: '#151b23', border: '#3d444d', surface: '#0d1117', ink: '#efefef', ink2: '#9ea7b1', line: '#4a525c', accent: '#338ced', wash: '#338ced', base: '#474f58', gap: '#e76624' },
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
