/**
 * Point canonical, Open Graph, Twitter, and JSON-LD URLs in HTML templates at this deployment.
 * Run: node scripts/patch-source-seo-urls.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  DEFAULT_DEPLOYMENT_SITE_URL,
  OFFICIAL_SITE_URL,
} from './indexing-policy.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SITE = DEFAULT_DEPLOYMENT_SITE_URL;

const ROOT_HTML = [
  'about.html',
  'contact.html',
  'faq.html',
  'hyper-compress.html',
  'kura.html',
  'licensing.html',
  'privacy.html',
  'terms.html',
];

function walkHtml(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walkHtml(p, out);
    else if (name.endsWith('.html')) out.push(p);
  }
  return out;
}

function patch(html) {
  let out = html.split(OFFICIAL_SITE_URL).join(SITE);
  out = out.replaceAll('https://bentopdf.com', SITE);
  out = out.replaceAll('http://www.bentopdf.com', SITE);
  out = out.replaceAll('http://bentopdf.com', SITE);
  return out;
}

const files = [
  ...ROOT_HTML.map((f) => path.join(ROOT, f)),
  ...walkHtml(path.join(ROOT, 'src/pages')),
];

let updated = 0;
for (const file of files) {
  const prev = fs.readFileSync(file, 'utf8');
  const next = patch(prev);
  if (next !== prev) {
    fs.writeFileSync(file, next);
    updated += 1;
  }
}

console.log(`patch-source-seo-urls: updated ${updated} HTML files → ${SITE}`);
