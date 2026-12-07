import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OVERRIDES = JSON.parse(
  fs.readFileSync(
    path.join(__dirname, 'data/en-homepage-subtitles.json'),
    'utf8'
  )
);

function escapeTs(value) {
  return value.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function applyToToolsTs(source) {
  let count = 0;
  const next = source.replace(
    /(href:\s*import\.meta\.env\.BASE_URL\s*\+\s*'([^']+\.html)'[\s\S]*?subtitle:\s*)(?:'(?:[^'\\]|\\.)*'|\n\s*'(?:[^'\\]|\\.)*')/g,
    (match, prefix, file) => {
      const slug = file.replace(/\.html$/, '');
      const text = OVERRIDES[slug];
      if (!text) return match;
      count++;
      return `${prefix}'${escapeTs(text)}'`;
    }
  );
  return { next, count };
}

function buildNameToI18nKey(mainSource) {
  const map = new Map();
  for (const m of mainSource.matchAll(
    /'((?:[^'\\]|\\.)*)':\s*'tools:((?:[^'\\]|\\.)*)'/g
  )) {
    const name = m[1].replace(/\\'/g, "'");
    const key = m[2].replace(/\\'/g, "'");
    if (!map.has(name)) map.set(name, key);
  }
  return map;
}

function slugToName() {
  const source = fs.readFileSync(
    path.join(ROOT, 'src/js/config/tools.ts'),
    'utf8'
  );
  const map = new Map();
  for (const m of source.matchAll(
    /href:\s*import\.meta\.env\.BASE_URL\s*\+\s*'([^']+\.html)'[\s\S]*?name:\s*'((?:[^'\\]|\\.)*)'/g
  )) {
    map.set(m[1].replace(/\.html$/, ''), m[2].replace(/\\'/g, "'"));
  }
  return map;
}

function applyToToolsJson(toolsJson, nameToKey, slugToNameMap) {
  let count = 0;
  for (const [slug, subtitle] of Object.entries(OVERRIDES)) {
    const name = slugToNameMap.get(slug);
    if (!name) continue;
    const key = nameToKey.get(name);
    if (!key || !toolsJson[key] || typeof toolsJson[key] !== 'object') continue;
    if (toolsJson[key].subtitle === subtitle) continue;
    toolsJson[key].subtitle = subtitle;
    count++;
  }
  return count;
}

const toolsTsPath = path.join(ROOT, 'src/js/config/tools.ts');
const toolsTs = fs.readFileSync(toolsTsPath, 'utf8');
const { next: toolsTsNext, count: tsCount } = applyToToolsTs(toolsTs);
fs.writeFileSync(toolsTsPath, toolsTsNext);

const mainTs = fs.readFileSync(path.join(ROOT, 'src/js/main.ts'), 'utf8');
const nameToKey = buildNameToI18nKey(mainTs);
const slugToNameMap = slugToName();

const toolsJsonPath = path.join(ROOT, 'public/locales/en/tools.json');
const toolsJson = JSON.parse(fs.readFileSync(toolsJsonPath, 'utf8'));
const jsonCount = applyToToolsJson(toolsJson, nameToKey, slugToNameMap);
fs.writeFileSync(toolsJsonPath, `${JSON.stringify(toolsJson, null, 2)}\n`);

console.log(
  `Applied ${Object.keys(OVERRIDES).length} subtitle overrides: ${tsCount} tools.ts replacements, ${jsonCount} tools.json keys updated.`
);
