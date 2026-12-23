/**
 * Replace upstream BentoPDF branding in translation content with this fork's public names.
 * Preserves GitHub paths such as github.com/alam00000/bentopdf for license attribution.
 * Run: node scripts/rebrand-translation-content.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { DEFAULT_DEPLOYMENT_SITE_URL } from './indexing-policy.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TRANSLATIONS_DIR = path.resolve(__dirname, '../translations');
const SITE_HOST = new URL(DEFAULT_DEPLOYMENT_SITE_URL).hostname;

const BRAND_BY_LANG = {
  en: 'Free PDF Converter',
  fr: 'Convertisseur PDF Gratuit',
  de: 'Free PDF Converter',
  es: 'Free PDF Converter',
  pt: 'Free PDF Converter',
  it: 'Free PDF Converter',
  nl: 'Free PDF Converter',
  pl: 'Free PDF Converter',
};

function rebrandString(text, lang) {
  const brand = BRAND_BY_LANG[lang] || 'Free PDF Converter';
  let out = text;
  out = out.replace(/\|\s*BentoPDF\b/g, `| ${brand}`);
  out = out.replace(/-\s*BentoPDF(?=[\s<"'.|])/g, `- ${brand}`);
  out = out.replace(/\bBentoPDF\b/g, brand);
  out = out.replace(
    /https?:\/\/www\.bentopdf\.com/g,
    DEFAULT_DEPLOYMENT_SITE_URL
  );
  out = out.replace(/https?:\/\/bentopdf\.com/g, DEFAULT_DEPLOYMENT_SITE_URL);
  out = out.replace(/\bbentopdf\.com\b/g, SITE_HOST);
  out = out.replace(/\bat bentopdf\.com\b/gi, 'sur ce site');
  out = out.replace(
    /\bOn bentopdf\.com\b/gi,
    'Sur le déploiement hébergé en amont'
  );
  out = out.replace(
    /contact@bentopdf\.com/g,
    `${DEFAULT_DEPLOYMENT_SITE_URL}/contact`
  );
  return out;
}

const langs = fs
  .readdirSync(TRANSLATIONS_DIR)
  .filter((d) => fs.statSync(path.join(TRANSLATIONS_DIR, d)).isDirectory());

let filesTouched = 0;
let stringsTouched = 0;

for (const lang of langs) {
  const contentPath = path.join(TRANSLATIONS_DIR, lang, 'content.json');
  if (!fs.existsSync(contentPath)) continue;
  const data = JSON.parse(fs.readFileSync(contentPath, 'utf8'));
  let changed = false;
  for (const [id, value] of Object.entries(data)) {
    if (typeof value !== 'string') continue;
    const next = rebrandString(value, lang);
    if (next !== value) {
      data[id] = next;
      changed = true;
      stringsTouched += 1;
    }
  }
  if (changed) {
    fs.writeFileSync(contentPath, `${JSON.stringify(data, null, 2)}\n`);
    filesTouched += 1;
  }
}

console.log(
  `rebrand-translation-content: ${stringsTouched} strings in ${filesTouched} content.json files`
);
