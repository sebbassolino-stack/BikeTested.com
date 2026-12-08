// Keeps page titles at 60 characters or fewer while keeping a ":" or "|" separator.
const MAX = 60;
const STOP = /\s+(?:and|with|for|the|a|an|of|to|in|on|&|-|\/)$/i;
function trimWords(s, max) {
  let out = s.trim();
  while (out.length > max && out.includes(' ')) out = out.slice(0, out.lastIndexOf(' '));
  while (STOP.test(out)) out = out.replace(STOP, '');
  return out.replace(/[\s,;:(\-]+$/, '');
}
function dropMiddle(s, max) {
  const words = s.split(/\s+/);
  if (s.length <= max || words.length < 4) return trimWords(s, max);
  const last = words.pop();
  while ((words.join(' ') + ' ' + last).length > max && words.length > 2) words.pop();
  return (words.join(' ') + ' ' + last).replace(STOP, '');
}
function shortName(base) {
  let s = base.replace(/^(.+?)\s+\1\b/i, '$1');
  const cut = s.search(/,|\s\(|\s+with\s|\s+for\s|\s+featuring\s|\s[–-]\s/i);
  if (cut > 12) s = s.slice(0, cut);
  return s.trim();
}
export function fitTitle(title, siteName) {
  if (!title || title.length <= MAX) return title;
  const suffix = ` | ${siteName}`;
  let core = title.endsWith(suffix) ? title.slice(0, -suffix.length) : title;
  core = core.replace(/\s+review:\s+who it suits$/i, ' Review').replace(/\s+review$/, ' Review');
  if ((core + suffix).length > MAX) core = core.replace(/^(.*?)\s+review:\s+.+$/i, '$1 Review');
  const noDate = core.replace(/\s*\((?:[A-Z][a-z]+ )?\d{4}\)/g, '').replace(/\s{2,}/g, ' ').trim();
  const cands = [core + suffix, noDate + suffix];
  if (/[:|]/.test(noDate)) cands.push(noDate);
  if (/ Review$/.test(noDate)) {
    const base = shortName(noDate.slice(0, -7));
    cands.push(`${base} Review${suffix}`, `${base}: Review`, `${dropMiddle(base, MAX - 8)}: Review`);
  } else if (noDate.includes(':')) {
    const head = noDate.slice(0, noDate.indexOf(':')).trim();
    cands.push(head + suffix, `${trimWords(head, MAX - suffix.length)}${suffix}`);
  } else {
    const noParen = noDate.replace(/\s*\([^)]*\)/g, '').trim();
    const q = noParen.indexOf('?');
    const comma = noParen.indexOf(',');
    cands.push(noParen + suffix);
    if (q > 10) cands.push(noParen.slice(0, q + 1) + suffix);
    if (comma > 10) cands.push(noParen.slice(0, comma) + suffix);
    cands.push(noParen, `${trimWords(noParen, MAX - suffix.length)}${suffix}`);
  }
  return cands.find((c) => c.length <= MAX && c.length > 12) || cands[cands.length - 1];
}
