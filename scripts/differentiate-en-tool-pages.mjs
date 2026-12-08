/**
 * Rewrite visible English SEO/help copy on src/pages/*.html tool templates.
 * Run: node scripts/differentiate-en-tool-pages.mjs
 */
import fs from 'fs';
import path from 'path';
import { JSDOM } from 'jsdom';
import { fileURLToPath } from 'url';
import { serializeJsonLd } from './json-ld.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PAGES_DIR = path.join(ROOT, 'src/pages');
const TOOLS_JSON = path.join(ROOT, 'public/locales/en/tools.json');
const FAQ_OVERRIDES_PATH = path.join(
  __dirname,
  'data/en-tool-faq-overrides.json'
);

const BRAND = 'Free PDF Converter';
const SITE_LABEL = 'web-free.site';

const toolsJson = JSON.parse(fs.readFileSync(TOOLS_JSON, 'utf8'));
const faqOverrides = fs.existsSync(FAQ_OVERRIDES_PATH)
  ? JSON.parse(fs.readFileSync(FAQ_OVERRIDES_PATH, 'utf8'))
  : {};

/** slug basename -> tool key from h1 data-i18n */
const slugToKeyFromHtml = new Map();

function toolKeyFromDom(document) {
  const h1 = document.querySelector('h1[data-i18n^="tools:"]');
  if (!h1) return null;
  const attr = h1.getAttribute('data-i18n') || '';
  const m = attr.match(/^tools:([^.]+)\./);
  return m ? m[1] : null;
}

function toolMeta(key) {
  if (!key || !toolsJson[key] || typeof toolsJson[key] !== 'object') {
    return { name: key, subtitle: '' };
  }
  const { name = key, subtitle = '' } = toolsJson[key];
  return { name, subtitle };
}

function buildSeoH1(name, subtitle) {
  const label = name || 'PDF tool';
  const tail = subtitle
    ? subtitle.replace(/\.$/, '')
    : `browser-based ${label.toLowerCase()} with no upload`;
  const capped = tail.length > 72 ? `${tail.slice(0, 69).trim()}…` : tail;
  return `${label} Online Free - ${capped.charAt(0).toUpperCase()}${capped.slice(1)}`;
}

function normalizeWhitespace(s) {
  return s.replace(/\s+/g, ' ').trim();
}

function stripIconText(summary) {
  return normalizeWhitespace(summary.replace(/\+\s*$/, ''));
}

const ANSWER_REWRITES = [
  [/BentoPDF's own engine/gi, 'a bundled in-browser engine'],
  [/BentoPDF/gi, BRAND],
  [/bentopdf\.com/gi, SITE_LABEL],
  [/No\.\s*The files/gi, 'Nothing is uploaded—the files'],
  [/No\.\s*Compression runs/gi, 'Compression runs locally using'],
  [
    /Are the PDFs uploaded to a server/gi,
    'Does this tool send files to a cloud server',
  ],
  [
    /Is my PDF uploaded to a server/gi,
    'Are my files sent anywhere off this device',
  ],
  [/inside your browser/gi, 'locally in your browser tab'],
  [/Click or drag and drop/gi, 'Use the drop zone or file picker'],
  [/Free online/gi, 'In-browser'],
  [/Yes\.\s*The merge/gi, 'Yes—the merge step'],
  [/runs entirely in your browser/gi, 'runs on your machine in the browser'],
];

const QUESTION_REWRITES = [
  [
    /^Does merging keep bookmarks\?/,
    'Will bookmarks survive after I combine files?',
  ],
  [
    /^Can I merge only some pages from each file\?/,
    'Can I include just certain pages from each PDF?',
  ],
  [
    /^What order will the files be in\?/,
    'How is page order decided before I download?',
  ],
  [
    /^Why do page numbers look wrong in the merged PDF\?/,
    'Why might page labels look odd after combining?',
  ],
  [
    /^Why is the merged file so large\?/,
    'What makes the output PDF bigger than expected?',
  ],
  [
    /^Can I merge PDFs that have different page sizes or orientations\?/,
    'Can I join landscape and portrait pages in one file?',
  ],
  [
    /^Are the PDFs uploaded to a server to be merged\?/,
    'Is merging done on your servers?',
  ],
  [
    /^Can I merge password-protected PDFs\?/,
    'What if a source file needs a password?',
  ],
  [
    /^Why is my PDF still large after compressing it\?/,
    'Why did compression barely shrink my file?',
  ],
  [
    /^How much does each compression level reduce image quality\?/,
    'How do Low, Medium, High, and Lossless differ?',
  ],
  [
    /^Can I compress a PDF to a specific size like 1 MB\?/,
    'Can I aim for an exact output size such as 1 MB?',
  ],
  [
    /^Is my PDF uploaded to a server for compression\?/,
    'Does compression happen offline on this computer?',
  ],
];

function rewriteQuestion(q) {
  let s = q;
  for (const [from, to] of QUESTION_REWRITES) {
    if (from.test(s)) {
      s = s.replace(from, to);
      return s;
    }
  }
  s = s.replace(/^Can I /, 'Is it possible to ');
  s = s.replace(/^Why does /, 'What causes ');
  s = s.replace(/^Why is /, 'What makes ');
  s = s.replace(/^How do I /, 'What is the way to ');
  s = s.replace(/^Does /, 'Will ');
  s = s.replace(/\?$/, '?');
  return s;
}

function rewriteAnswer(html) {
  let s = html;
  for (const [from, to] of ANSWER_REWRITES) {
    s = s.replace(from, to);
  }
  return s;
}

function classifySlug(slug) {
  if (slug.includes('compress')) return 'compress';
  if (slug.includes('merge') || slug === 'alternate-merge') return 'merge';
  if (slug.includes('split') || slug.includes('extract-pages')) return 'split';
  if (
    slug.includes('protect') ||
    slug.includes('unlock') ||
    slug.includes('sign')
  )
    return 'security';
  if (slug.endsWith('-to-pdf')) return 'toPdf';
  if (slug.startsWith('pdf-to-')) return 'fromPdf';
  if (
    slug.includes('edit') ||
    slug.includes('annotate') ||
    slug.includes('stamp')
  )
    return 'edit';
  return 'general';
}

function howItWorksSteps(slug, name) {
  const kind = classifySlug(slug);
  const base = {
    compress: [
      [
        'Add your PDFs',
        'Open the tool and load one PDF or a whole batch from your device.',
      ],
      [
        'Pick strength',
        'Choose Low, Medium, High, or Lossless, or open custom controls for grayscale and rasterize options.',
      ],
      [
        'Run compression',
        'Start the job and wait while the WebAssembly engine rewrites images and streams inside the tab.',
      ],
      [
        'Save results',
        'Download a single PDF or a zip when you compressed multiple files.',
      ],
    ],
    merge: [
      [
        'Load documents',
        'Drop every PDF you want in the finished file, then add more if needed.',
      ],
      [
        'Set order & pages',
        'Reorder files, switch to Page Mode if needed, and type page ranges such as 1-3, 5.',
      ],
      [
        'Choose merge options',
        'Toggle bookmark labels, duplicate-font cleanup, or other checkboxes that match your output.',
      ],
      [
        'Download combined PDF',
        'Save one merged document with pages in the sequence you arranged.',
      ],
    ],
    split: [
      [
        'Open the PDF',
        'Upload the document you want to divide or pull pages from.',
      ],
      [
        'Mark ranges',
        'Select page numbers, ranges, or split points shown in the preview.',
      ],
      [
        'Generate outputs',
        'Run split to create new files for each range or segment you defined.',
      ],
      [
        'Download pieces',
        'Grab individual PDFs or a zip archive, depending on the tool.',
      ],
    ],
    toPdf: [
      [
        'Choose source files',
        `Select the ${name.replace(/ to PDF/i, '').toLowerCase()} files you want converted.`,
      ],
      [
        'Review options',
        'Adjust layout or quality settings if the tool exposes them.',
      ],
      [
        'Convert locally',
        'Transformation runs in the browser; nothing is queued on a remote server.',
      ],
      [
        'Get your PDF',
        'Download the PDF output ready to print, email, or archive.',
      ],
    ],
    fromPdf: [
      ['Upload PDF', 'Load the PDF you need to export or transform.'],
      [
        'Set export options',
        'Pick format-specific settings such as DPI, pages, or text mode when available.',
      ],
      [
        'Export in-browser',
        'The converter reads the PDF locally and builds the output format.',
      ],
      [
        'Download export',
        'Save images, documents, or data files to your computer.',
      ],
    ],
    security: [
      [
        'Load protected PDF',
        'Add the file and enter an open password if prompted.',
      ],
      [
        'Configure security',
        'Set passwords, permissions, signatures, or removal options shown in the form.',
      ],
      [
        'Apply changes',
        'Process the document with the PDF engine in your tab.',
      ],
      [
        'Save secured copy',
        'Download the updated file and store it safely offline.',
      ],
    ],
    edit: [
      ['Open PDF', 'Upload the file you plan to mark up or edit.'],
      [
        'Make changes',
        'Use on-page controls to add text, annotations, stamps, or attachments.',
      ],
      [
        'Preview result',
        'Review pages before exporting in case you need another pass.',
      ],
      [
        'Export PDF',
        'Download the edited document without sending it through a cloud service.',
      ],
    ],
    general: [
      ['Upload', `Add the file(s) required for ${name.toLowerCase()}.`],
      [
        'Adjust settings',
        'Use the on-screen options that control how this tool behaves.',
      ],
      [
        'Process',
        'Click the main action button and let the worker finish the job.',
      ],
      ['Download', 'Save the output to your downloads folder.'],
    ],
  };
  return base[kind] || base.general;
}

function renderHowItWorks(document, slug, name) {
  const section = [...document.querySelectorAll('section')].find((s) =>
    s.querySelector('h2[data-i18n="howItWorks.title"]')
  );
  if (!section) return false;
  const container = section.querySelector('div.space-y-6');
  if (!container) return false;
  const steps = howItWorksSteps(slug, name);
  container.innerHTML = '';
  steps.forEach(([title, body], i) => {
    const row = document.createElement('div');
    row.className = 'flex items-start gap-4';
    row.innerHTML = `
          <div
            class="flex-shrink-0 w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold"
          >
            ${i + 1}
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-white mb-1">${title}</h3>
            <p class="text-gray-400">${body}</p>
          </div>`;
    container.appendChild(row);
  });
  return true;
}

function subtitleForRelated(href, linkTitle) {
  const m = href.match(/([a-z0-9-]+)\.html/);
  const slug = m ? m[1] : null;
  if (slug && slugToKeyFromHtml.has(slug)) {
    const meta = toolMeta(slugToKeyFromHtml.get(slug));
    if (meta.subtitle) return meta.subtitle;
  }
  return `Open the ${linkTitle} tool on ${SITE_LABEL}—no account required.`;
}

function renderRelatedTools(document) {
  const section = [...document.querySelectorAll('section')].find((s) =>
    s.querySelector('h2[data-i18n="relatedTools.title"]')
  );
  if (!section) return;
  for (const card of section.querySelectorAll('a.block.bg-gray-800')) {
    const h3 = card.querySelector('h3');
    const p = card.querySelector('p');
    if (!h3 || !p) continue;
    const href = card.getAttribute('href') || '';
    const title = h3.textContent.trim();
    p.textContent = subtitleForRelated(href, title);
  }
}

function renderFaqFromOverrides(document, slug) {
  const ov = faqOverrides[slug];
  if (!ov?.faqs?.length) return false;
  const list = document.querySelector('.faq-list');
  if (!list) return false;
  list.innerHTML = '';
  for (const { q, a } of ov.faqs) {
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

function applyUiHints(document, slug) {
  const hints = faqOverrides[slug]?.uiHints;
  if (!hints?.length) return;
  const panels = document.querySelectorAll(
    'div.p-3.bg-gray-900.rounded-lg.border ul.list-disc li'
  );
  if (!panels.length) return;
  hints.forEach((text, i) => {
    if (panels[i]) panels[i].textContent = text;
  });
}

function renderFaqs(document, slug) {
  if (renderFaqFromOverrides(document, slug)) return;
  for (const details of document.querySelectorAll('details.faq-d')) {
    const summary = details.querySelector('summary.faq-d-q');
    const answer = details.querySelector('p.faq-d-a');
    if (!summary || !answer) continue;
    const q = stripIconText(summary.textContent);
    const newQ = rewriteQuestion(q);
    const icon = summary.querySelector('i.faq-d-icon');
    summary.textContent = '';
    summary.append(document.createTextNode(newQ + ' '));
    if (icon) summary.appendChild(icon);
    answer.innerHTML = rewriteAnswer(answer.innerHTML);
  }
}

function toolGuideHtml(slug, name, subtitle) {
  const kind = classifySlug(slug);
  const extras = {
    compress:
      'Compression works best on image-heavy scans and presentations; text-only PDFs may barely change size. Try a stronger preset or a target-size field when email or portal limits matter.',
    merge:
      'Put the files in final order before merging—reordering afterward means running another tool. If you only need one chapter from a long PDF, use page ranges instead of importing the whole file.',
    split:
      'Double-check page numbers against the preview thumbnails; scanned PDFs sometimes hide blank pages that still count toward numbering.',
    security:
      'Store passwords in a manager, not in the document title. After unlocking for editing, add a new password if the file will be shared again.',
    toPdf:
      'Batch conversions often download as a zip even for one file, so you can spot which output belongs to which source name.',
    fromPdf:
      'Export quality depends on how the PDF was built; scanned pages become images, while digital PDFs may yield selectable text.',
    edit: 'Save a copy before heavy markup so you can revert. Large files may take longer to render previews.',
    general:
      'Keep the tab open until the progress message clears. If your browser blocks downloads, allow them for this site once.',
  };
  const extra = extras[kind] || extras.general;
  const para1 = subtitle
    ? `${subtitle} ${BRAND} hosts this utility at ${SITE_LABEL} with processing in your browser, which suits confidential paperwork.`
    : `${name} on ${BRAND} runs locally in your browser at ${SITE_LABEL}, which keeps sensitive files off shared servers.`;
  return `
    <section class="max-w-4xl mx-auto px-4 py-10 border-t border-gray-800" data-wf-tool-guide>
      <h2 class="text-xl md:text-2xl font-bold text-white mb-4">When to use this tool</h2>
      <div class="space-y-4 text-gray-400 text-sm leading-relaxed">
        <p>${para1}</p>
        <p>${extra}</p>
        <p><strong class="text-gray-200">Quick checklist:</strong> use an up-to-date browser, confirm the input opens without errors, enter any file password when asked, and download the result before closing the tab. For modules that fail to load, visit the WASM settings page linked from the footer.</p>
      </div>
    </section>`;
}

function insertToolGuide(document, slug, name, subtitle) {
  if (document.querySelector('[data-wf-tool-guide]')) return;
  const hiw = [...document.querySelectorAll('section')].find((s) =>
    s.querySelector('h2[data-i18n="howItWorks.title"]')
  );
  if (!hiw) return;
  const guideDom = new JSDOM(toolGuideHtml(slug, name, subtitle).trim());
  const section = guideDom.window.document.body.firstElementChild;
  if (section) hiw.parentNode.insertBefore(section, hiw);
}

function updateHowToJsonLd(document, slug, name) {
  for (const script of document.querySelectorAll(
    'script[type="application/ld+json"]'
  )) {
    let data;
    try {
      data = JSON.parse(script.textContent || '');
    } catch {
      continue;
    }
    if (data && data['@type'] === 'HowTo') {
      const steps = howItWorksSteps(slug, name);
      data.name = `How to ${name.replace(/ Online Free.*/, '')} on ${BRAND}`;
      data.description = `Steps to use ${name.split('—')[0].trim()} at ${SITE_LABEL} without uploading files.`;
      data.step = steps.map(([stepName, text], i) => ({
        '@type': 'HowToStep',
        position: i + 1,
        name: stepName,
        text,
      }));
      script.textContent = serializeJsonLd(data);
    }
  }
}

function updateMetaDescription(document, subtitle, name) {
  const desc = normalizeWhitespace(
    subtitle ||
      `${name} in your browser with no uploads, signup, or watermarks. Part of ${BRAND} on ${SITE_LABEL}.`
  );
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', desc);
}

function neutralizeBodyProse(html) {
  return html
    .replace(/BentoPDF's own engine/gi, 'an in-browser WebAssembly engine')
    .replace(/BentoPDF/gi, BRAND);
}

/** Pre-scan all pages for slug -> key */
function buildSlugKeyMap() {
  for (const file of fs
    .readdirSync(PAGES_DIR)
    .filter((f) => f.endsWith('.html'))) {
    const slug = file.replace(/\.html$/, '');
    const html = fs.readFileSync(path.join(PAGES_DIR, file), 'utf8');
    const dom = new JSDOM(html);
    const key = toolKeyFromDom(dom.window.document);
    if (key) slugToKeyFromHtml.set(slug, key);
  }
}

function applyPage(filePath) {
  const slug = path.basename(filePath, '.html');
  const html = fs.readFileSync(filePath, 'utf8');
  const dom = new JSDOM(html);
  const document = dom.window.document;
  if (document.body) {
    document.body.innerHTML = neutralizeBodyProse(document.body.innerHTML);
  }
  const toolKey = toolKeyFromDom(document) || slugToKeyFromHtml.get(slug);
  const meta = toolMeta(toolKey);
  let { name, subtitle } = meta;
  if (!name) {
    const plainH1 = dom.window.document.querySelector(
      '#tool-uploader h1, h1:not(.sr-only)'
    );
    name = plainH1?.textContent?.trim() || slug.replace(/-/g, ' ');
    const subEl = dom.window.document.querySelector(
      '#tool-uploader p.text-gray-400'
    );
    subtitle = subtitle || subEl?.textContent?.trim() || '';
  }
  const seoH1 = buildSeoH1(name, subtitle);

  if (toolKey && toolsJson[toolKey] && name) {
    toolsJson[toolKey].seoH1 = seoH1;
  }

  let h1 = document.querySelector('h1[data-i18n^="tools:"]');
  if (h1 && toolKey) {
    h1.setAttribute('data-i18n', `tools:${toolKey}.seoH1`);
    h1.textContent = seoH1;
  } else {
    h1 =
      document.querySelector('#tool-uploader h1') ||
      document.querySelector('h1');
    if (h1 && !h1.classList.contains('sr-only')) {
      const shortName = h1.textContent.trim();
      const subEl = document.querySelector('#tool-uploader p.text-gray-400');
      const subText = subEl?.textContent?.trim() || '';
      h1.textContent = buildSeoH1(shortName, subText);
    }
  }

  const sub = toolKey
    ? document.querySelector(`[data-i18n="tools:${toolKey}.subtitle"]`)
    : null;
  if (sub && subtitle) sub.textContent = subtitle;

  insertToolGuide(document, slug, name, subtitle);
  renderHowItWorks(document, slug, name);
  renderRelatedTools(document);
  applyUiHints(document, slug);
  renderFaqs(document, slug);
  updateHowToJsonLd(document, slug, name);
  updateMetaDescription(document, subtitle, name);

  let out = dom.serialize();
  out = out.replace(/\{\{&gt;\s*/g, '{{> ');
  fs.writeFileSync(filePath, out);
  return slug;
}

buildSlugKeyMap();
const files = fs
  .readdirSync(PAGES_DIR)
  .filter((f) => f.endsWith('.html'))
  .map((f) => path.join(PAGES_DIR, f));

const updated = [];
for (const file of files) {
  updated.push(applyPage(file));
}

fs.writeFileSync(TOOLS_JSON, `${JSON.stringify(toolsJson, null, 2)}\n`);
console.log(
  `differentiate-en-tool-pages: updated ${updated.length} pages; added seoH1 to en/tools.json`
);
