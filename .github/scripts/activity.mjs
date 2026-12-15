// Draws the activity card from public GitHub data.
// In GitHub Actions it uses the API. On a laptop without a token it reads the public contributions page.
// If anything fails it stops with an error, so the last good image stays in place.
import { writeFileSync } from 'node:fs';
import { themes, text, svg } from './theme.mjs';

const USER = 'Aayush1259';
const token = process.env.GITHUB_TOKEN;
const get = async (url, options = {}) => {
  const res = await fetch(url, { ...options, headers: { 'User-Agent': 'profile-readme', ...options.headers } });
  if (!res.ok) throw new Error(`${res.status} from ${url}`);
  return res;
};

async function loadDays() {
  if (token) {
    const query = `{ user(login: "${USER}") { contributionsCollection { contributionCalendar { weeks { contributionDays { date contributionCount } } } } } }`;
    const res = await get('https://api.github.com/graphql', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({ query }) });
    const json = await res.json();
    if (json.errors) throw new Error(JSON.stringify(json.errors));
    return json.data.user.contributionsCollection.contributionCalendar.weeks
      .flatMap((w) => w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount })));
  }
  const html = await (await get(`https://github.com/users/${USER}/contributions`, { headers: { 'X-Requested-With': 'XMLHttpRequest' } })).text();
  const counts = new Map([...html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>\s*(No|[\d,]+) contribution/g)]
    .map((m) => [m[1], m[2] === 'No' ? 0 : Number(m[2].replace(/,/g, ''))]));
  return [...html.matchAll(/<td[^>]*>/g)].map((m) => m[0]).filter((td) => td.includes('data-date=')).map((td) => {
    const id = td.match(/\bid="([^"]+)"/)[1];
    if (!counts.has(id)) throw new Error(`no count for ${id}`);
    return { date: td.match(/data-date="([^"]+)"/)[1], count: counts.get(id) };
  });
}

async function loadProfile() {
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  const profile = await (await get(`https://api.github.com/users/${USER}`, { headers })).json();
  return { repos: profile.public_repos, since: profile.created_at.slice(0, 4) };
}

const days = (await loadDays()).sort((a, b) => a.date.localeCompare(b.date));
if (days.length < 300) throw new Error(`only ${days.length} days of data`);
const { repos, since } = await loadProfile();

const total = days.reduce((sum, d) => sum + d.count, 0);
const active = days.filter((d) => d.count > 0).length;

const weeks = [];
for (const d of days) {
  if (!weeks.length || new Date(`${d.date}T00:00:00Z`).getUTCDay() === 0) weeks.push({ start: d.date, count: 0 });
  if (d.count > 0) weeks.at(-1).count += 1; // active days, so one huge day cannot hide the rest
}
const month = (date) => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' });
const updated = new Date(`${days.at(-1).date}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

function card(t) {
  const tiles = [[total.toLocaleString('en-US'), 'contributions'], [active, 'active days'], [repos, 'public repositories'], [since, 'on GitHub since']]
    .map(([v, label], i) => text(40 + i * 198, 104, 34, t.ink, v, 'font-weight="700"') + text(40 + i * 198, 128, 16, t.ink2, label)).join('\n');
  const x0 = 40, width = 760, base = 296, tall = 116, max = 7;
  const slot = width / weeks.length, bw = Math.max(slot - 4, 2);
  const best = Math.max(...weeks.map((w) => w.count)), peak = weeks.findIndex((w) => w.count === best);
  const bars = weeks.map((w, i) => {
    if (!w.count) return '';
    const h = Math.max((w.count / max) * tall, 3), x = x0 + i * slot, r = Math.min(4, h, bw / 2);
    return `<path d="M${x.toFixed(1)} ${base}V${(base - h + r).toFixed(1)}q0 -${r} ${r} -${r}h${(bw - 2 * r).toFixed(1)}q${r} 0 ${r} ${r}V${base}Z" fill="${t.accent}"/>`;
  }).join('');
  let last = '', lastX = -100;
  const months = weeks.map((w, i) => {
    const m = month(w.start), x = x0 + i * slot;
    if (m === last || x - lastX < 46 || x > x0 + width - 24) return '';
    last = m; lastX = x;
    return text(x.toFixed(1), base + 22, 14, t.ink2, m);
  }).join('');
  const px = x0 + peak * slot + bw / 2;
  const anchor = px > 720 ? 'end' : px < 120 ? 'start' : 'middle';
  return svg(840, 350, 'My last year on GitHub',
    `${total} contributions, ${active} active days, ${repos} public repositories, on GitHub since ${since}. Most active week: ${best} of 7 days, starting ${weeks[peak].start}. Updated ${updated}.`,
    `<rect x="1" y="1" width="838" height="348" rx="16" fill="${t.surface}" stroke="${t.border}"/>
${text(40, 44, 22, t.ink, 'My last year on GitHub', 'font-weight="700"')}
${text(800, 44, 14, t.ink2, `Updated ${updated}`, 'text-anchor="end"')}
${tiles}
<line x1="${x0}" y1="${base}" x2="${x0 + width}" y2="${base}" stroke="${t.base}"/>
${bars}
${text((px + (anchor === 'end' ? bw / 2 : anchor === 'start' ? -bw / 2 : 0)).toFixed(1), (base - (best / max) * tall - 8).toFixed(1), 14, t.ink, `Best week: ${best} of 7 days`, `text-anchor="${anchor}" font-weight="600"`)}
${months}
${text(x0, 338, 13, t.ink2, 'Days with a contribution, each week')}`);
}

for (const [name, t] of Object.entries(themes)) writeFileSync(new URL(`../../assets/activity-${name}.svg`, import.meta.url), card(t));
console.log({ total, active, repos, since, weeks: weeks.length, updated });
