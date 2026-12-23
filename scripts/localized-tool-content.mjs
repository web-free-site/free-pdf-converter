import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');

const cache = new Map();

function loadOverrides(lang) {
  if (cache.has(lang)) return cache.get(lang);
  const p = path.join(DATA_DIR, `${lang}-tool-faq-overrides.json`);
  const data =
    fs.existsSync(p) && fs.statSync(p).isFile()
      ? JSON.parse(fs.readFileSync(p, 'utf8'))
      : {};
  cache.set(lang, data);
  return data;
}

function renderFaqs(document, faqs) {
  const list = document.querySelector('.faq-list');
  if (!list || !faqs?.length) return false;
  list.innerHTML = '';
  for (const { q, a } of faqs) {
    const details = document.createElement('details');
    details.className = 'faq-d';
    details.innerHTML = `
          <summary class="faq-d-q">
            ${q}
            <i data-lucide="plus" class="faq-d-icon"></i>
          </summary>
          <p class="faq-d-a">${a}</p>`;
    list.appendChild(details);
  }
  return true;
}

function applyUiHints(document, hints) {
  if (!hints?.length) return;
  const panels = document.querySelectorAll(
    'div.p-3.bg-gray-900.rounded-lg.border ul.list-disc li'
  );
  hints.forEach((text, i) => {
    if (panels[i]) panels[i].textContent = text;
  });
}

function patchToolGuide(document, guide) {
  if (!guide?.paragraphs?.length) return;
  const section = document.querySelector('[data-wf-tool-guide]');
  if (!section) return;
  const paras = section.querySelectorAll('p');
  guide.paragraphs.forEach((text, i) => {
    if (paras[i]) paras[i].textContent = text;
  });
}

/**
 * Apply per-language FAQ / UI hint overrides before dist write (non-English tool pages).
 */
export function applyLocalizedToolContent(document, pageSlug, lang) {
  if (lang === 'en') return false;
  const overrides = loadOverrides(lang)[pageSlug];
  if (!overrides) return false;
  let touched = false;
  if (overrides.faqs?.length && renderFaqs(document, overrides.faqs)) {
    touched = true;
  }
  if (overrides.uiHints?.length) {
    applyUiHints(document, overrides.uiHints);
    touched = true;
  }
  if (overrides.guide) {
    patchToolGuide(document, overrides.guide);
    touched = true;
  }
  return touched;
}
