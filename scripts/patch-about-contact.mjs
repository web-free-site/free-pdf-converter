import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const brand = 'Free PDF Converter';
const BENTOPDF_ATTRIB = '\uE000BENTOPDF_ATTRIB\uE001';

/** Keep AGPL upstream name on github.com/alam00000/bentopdf links and related copy. */
function preserveBentopdfAttribution(html) {
  let out = html;
  out = out.replace(
    /(<a\b[\s\S]*?href="https:\/\/github\.com\/alam00000\/bentopdf"[\s\S]*?>)\s*(?:BentoPDF|Free PDF Converter)\s*<\/a\s*>/gi,
    `$1${BENTOPDF_ATTRIB}</a>`
  );
  out = out.replace(
    /\bupstream BentoPDF community\b/gi,
    `upstream ${BENTOPDF_ATTRIB} community`
  );
  return out;
}

function restoreBentopdfAttribution(html) {
  return html.replaceAll(BENTOPDF_ATTRIB, 'BentoPDF');
}

for (const file of [
  'about.html',
  'contact.html',
  'privacy.html',
  'terms.html',
]) {
  const p = path.join(root, file);
  if (!fs.existsSync(p)) continue;
  let html = fs.readFileSync(p, 'utf8');
  html = preserveBentopdfAttribution(html);
  html = html.replace(/BentoPDF/g, brand);
  html = restoreBentopdfAttribution(html);
  html = html.replace(/Hi, I'm Alam\./, 'Free PDF tools for everyone.');
  html = html.replace(/I build BentoPDF\./, 'By Gentil M., Kigali.');
  fs.writeFileSync(p, html);
}
