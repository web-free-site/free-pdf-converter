/**
 * Compare visible text lines (>25 chars) on built English HTML vs www.bentopdf.com/<slug>.
 * Usage: node scripts/measure-bentopdf-overlap.mjs [slug slug ...]
 */
import fs from 'fs';
import path from 'path';
import { JSDOM } from 'jsdom';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '../dist');

function extractLines(html) {
  const dom = new JSDOM(html);
  const doc = dom.window.document;
  for (const el of doc.querySelectorAll(
    'script, style, noscript, iframe, svg, #wf-more-tools'
  )) {
    el.remove();
  }
  const text = doc.body?.textContent || '';
  return [
    ...new Set(
      text
        .split('\n')
        .map((l) => l.replace(/\s+/g, ' ').trim())
        .filter((l) => l.length > 25)
    ),
  ];
}

function resolveLocalFile(slug) {
  const candidates = [
    path.join(DIST, slug, 'index.html'),
    path.join(DIST, `${slug}.html`),
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

async function fetchUpstream(slug) {
  const url = `https://www.bentopdf.com/${slug}`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'free-pdf-converter-seo-audit/1.0' },
  });
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  return res.text();
}

function pctIdentical(localLines, upstreamLines) {
  const up = new Set(upstreamLines);
  let same = 0;
  for (const line of localLines) {
    if (up.has(line)) same++;
  }
  const denom = Math.max(localLines.length, 1);
  return {
    same,
    local: localLines.length,
    upstream: upstreamLines.length,
    pct: (same / denom) * 100,
  };
}

const slugs = process.argv.slice(2);
const defaultSlugs = [
  'merge-pdf',
  'compress-pdf',
  'delete-pages',
  'edit-pdf',
  'protect-pdf',
  'pdf-to-word',
  'split-pdf',
  'bates-numbering',
];
const targets = slugs.length ? slugs : defaultSlugs;

for (const slug of targets) {
  const localPath = resolveLocalFile(slug);
  if (!localPath) {
    console.log(`${slug}: local dist file missing`);
    continue;
  }
  const localLines = extractLines(fs.readFileSync(localPath, 'utf8'));
  let upstreamHtml;
  try {
    upstreamHtml = await fetchUpstream(slug);
  } catch (e) {
    console.log(`${slug}: fetch failed: ${e.message}`);
    continue;
  }
  const upstreamLines = extractLines(upstreamHtml);
  const { same, local, upstream, pct } = pctIdentical(
    localLines,
    upstreamLines
  );
  console.log(
    `${slug}: ${pct.toFixed(1)}% identical lines (${same}/${local} local lines match upstream; upstream ${upstream} unique lines)`
  );
}
