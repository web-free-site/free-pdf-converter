import fs from 'fs';
import path from 'path';
import { marked } from 'marked';
import { fileURLToPath } from 'url';
import { serializeJsonLd } from './json-ld.mjs';
import { resolveSiteUrl } from './indexing-policy.mjs';
import { loadProductionEnv } from './load-production-env.mjs';

loadProductionEnv();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const POSTS_DIR = path.resolve(__dirname, '../blog/posts');
const BLOG_DIR = path.resolve(__dirname, '../blog');
const SITE_URL = resolveSiteUrl();
const SITE_NAME = 'Free PDF Converter';
const EDITORIAL = {
  name: 'Free PDF Converter editorial',
  url: `${SITE_URL}/blog/about-these-guides`,
};

const LINK_CLASS = 'text-indigo-300 hover:text-indigo-400';

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function styleBody(html) {
  return html
    .replace(/<h2>/g, '<h2 class="text-2xl font-bold text-white mt-10 mb-4">')
    .replace(/<h3>/g, '<h3 class="text-xl font-semibold text-white mt-6 mb-2">')
    .replace(/<p>/g, '<p class="text-gray-300 leading-relaxed mb-5">')
    .replace(
      /<ol>/g,
      '<ol class="list-decimal list-inside text-gray-300 leading-relaxed mb-5 space-y-2">'
    )
    .replace(
      /<ul>/g,
      '<ul class="list-disc list-inside text-gray-300 leading-relaxed mb-5 space-y-2">'
    )
    .replace(
      /<table>/g,
      '<div class="overflow-x-auto mb-6"><table class="w-full text-left text-sm text-gray-300 border-collapse">'
    )
    .replace(/<\/table>/g, '</table></div>')
    .replace(
      /<th(?=[ >])[^>]*>/g,
      '<th class="border-b border-gray-600 px-3 py-2 font-semibold text-white">'
    )
    .replace(
      /<td(?=[ >])[^>]*>/g,
      '<td class="border-b border-gray-800 px-3 py-2 align-top">'
    )
    .replace(
      /<a href="http/g,
      `<a rel="noopener" class="${LINK_CLASS}" href="http`
    )
    .replace(/<a href="\//g, `<a class="${LINK_CLASS}" href="/`);
}

function renderInline(markdown) {
  return styleBody(marked.parseInline(markdown));
}

function formatDate(iso) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function parsePost(file) {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf-8');
  if (/[—–]/.test(raw)) {
    throw new Error(
      `${file}: contains an em or en dash, which the house style forbids`
    );
  }
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    throw new Error(`${file}: missing JSON frontmatter between --- markers`);
  }
  let meta;
  try {
    meta = JSON.parse(match[1]);
  } catch (err) {
    throw new Error(`${file}: frontmatter is not valid JSON: ${err.message}`, {
      cause: err,
    });
  }
  for (const key of [
    'title',
    'h1',
    'description',
    'date',
    'breadcrumb',
    'card',
  ]) {
    if (!meta[key]) throw new Error(`${file}: frontmatter missing "${key}"`);
  }
  return { slug: file.replace(/\.md$/, ''), meta, body: match[2].trim() };
}

function plainText(markdown) {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`>#]/g, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/^\s*[-+]\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function questionSections(body) {
  const sections = [];
  const parts = body.split(/^##\s+/m).slice(1);
  for (const part of parts) {
    const newline = part.indexOf('\n');
    const heading = (newline === -1 ? part : part.slice(0, newline)).trim();
    if (!heading.endsWith('?')) continue;
    const answer = plainText(newline === -1 ? '' : part.slice(newline + 1));
    if (!answer) continue;
    sections.push({ q: heading, a: answer.slice(0, 600) });
  }
  return sections;
}

function faqSchema(entries) {
  if (entries.length === 0) return '';
  return `
    <script type="application/ld+json">
      ${serializeJsonLd({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: entries.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: plainText(f.a) },
        })),
      })}
    </script>`;
}

function howToSchema(meta, url) {
  const howTo = meta.howTo;
  if (!howTo?.steps?.length) return '';
  return `
    <script type="application/ld+json">
      ${serializeJsonLd({
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: howTo.name || meta.h1,
        description: meta.description,
        step: howTo.steps.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.name,
          text: plainText(step.text),
        })),
      })}
    </script>`;
}

function renderFaqs(faqs) {
  if (!faqs || faqs.length === 0) return '';
  const items = faqs
    .map(
      (f) => `        <details class="faq-d">
          <summary class="faq-d-q">${escapeHtml(f.q)}<i data-lucide="plus" class="faq-d-icon"></i></summary>
          <p class="faq-d-a">
            ${renderInline(f.a)}
          </p>
        </details>`
    )
    .join('\n');
  return `
      <h2 class="text-2xl font-bold text-white mt-10 mb-4">FAQ</h2>
      <div class="faq-list">
${items}
      </div>`;
}

function renderCta(cta) {
  if (!cta) return '';
  return `
      <div class="bg-gray-800 border border-gray-700 rounded-xl p-6 my-10">
        <p class="text-white font-semibold mb-2">${escapeHtml(cta.heading)}</p>
        <p class="text-gray-400 mb-4">${escapeHtml(cta.text)}</p>
        <a
          href="${cta.href}"
          class="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-lg"
          >${escapeHtml(cta.label)}</a
        >
      </div>`;
}

function renderPost({ slug, meta, body }) {
  const url = `${SITE_URL}/blog/${slug}`;
  const updated = meta.updated || meta.date;
  const bodyHtml = styleBody(marked.parse(body));
  const faqEntries =
    meta.faqs && meta.faqs.length > 0 ? meta.faqs : questionSections(body);

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(meta.title)}</title>
    <meta name="description" content="${escapeHtml(meta.description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${escapeHtml(meta.ogTitle || meta.h1)}" />
    <meta property="og:description" content="${escapeHtml(meta.description)}" />
    <meta property="og:image" content="${SITE_URL}/images/og-tools.png" />
    <meta property="og:site_name" content="${SITE_NAME}" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="icon" type="image/svg+xml" href="/images/favicon.svg" />
    <link rel="icon" href="/favicon.ico" sizes="32x32" />
    <link href="/src/css/styles.css" rel="stylesheet" />
    <script src="https://ref.web-free.site/r.js" defer></script>
</head>

  <body class="antialiased bg-gray-900">
    {{> navbar }}

    <article class="max-w-3xl mx-auto px-4 py-12">
      <nav
        class="flex items-center gap-2 text-sm text-gray-400 mb-6"
        aria-label="Breadcrumb"
      >
        <a href="/blog/" class="hover:text-indigo-300">Blog</a>
        <i class="ph ph-caret-right text-xs" aria-hidden="true"></i>
        <span class="text-gray-300">${escapeHtml(meta.breadcrumb)}</span>
      </nav>

      <h1 class="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
        ${escapeHtml(meta.h1)}
      </h1>

      <div class="flex items-center gap-3 mb-10 text-sm text-gray-400">
        <div>
          <a href="/blog/about-these-guides" class="text-gray-200 font-semibold hover:text-indigo-300">${EDITORIAL.name}</a>
          ·
          <time datetime="${meta.date}">${formatDate(meta.date)}</time>
        </div>
      </div>

${bodyHtml}
${renderCta(meta.cta)}
${renderFaqs(meta.faqs)}
    </article>

    {{> footer }}
    <script type="module" src="/src/js/utils/lucide-init.ts"></script>
    <script type="module" src="/src/js/mobileMenu.ts"></script>
    <script type="module">
      import '@phosphor-icons/web/regular';
    </script>

    <script type="application/ld+json">
      ${serializeJsonLd({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: meta.h1,
        description: meta.description,
        url,
        datePublished: meta.date,
        dateModified: updated,
        image: `${SITE_URL}/images/og-tools.png`,
        author: {
          '@type': 'Organization',
          name: EDITORIAL.name,
          url: EDITORIAL.url,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: SITE_URL,
        },
      })}
    </script>
    <script type="application/ld+json">
      ${serializeJsonLd({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Blog',
            item: `${SITE_URL}/blog/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: meta.breadcrumb,
            item: url,
          },
        ],
      })}
    </script>${faqSchema(faqEntries)}${howToSchema(meta, url)}
  </body>
</html>
`;
}

function renderIndex(posts) {
  const cards = posts
    .map(
      ({ slug, meta }) => `        <a
          href="/blog/${slug}"
          class="block bg-gray-800 border border-gray-700 rounded-xl p-6 hover:border-indigo-500 transition-colors"
        >
          <h2 class="text-xl font-bold text-white mb-2">
            ${escapeHtml(meta.h1)}
          </h2>
          <p class="text-gray-400 mb-3">
            ${escapeHtml(meta.card)}
          </p>
          <span class="text-sm text-gray-500">${formatDate(meta.date)}</span>
        </a>`
    )
    .join('\n\n');

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Free PDF Converter Blog: Practical PDF Guides</title>
    <meta
      name="description"
      content="Step-by-step PDF guides from Free PDF Converter: edit, convert, and compare tools while your files stay on your device. Written for this site, not republished from elsewhere."
    />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${SITE_URL}/blog/" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${SITE_URL}/blog/" />
    <meta property="og:title" content="Free PDF Converter Blog: Practical PDF Guides" />
    <meta
      property="og:description"
      content="Practical PDF guides and honest tool comparisons from Free PDF Converter."
    />
    <meta property="og:image" content="${SITE_URL}/images/og-tools.png" />
    <meta property="og:site_name" content="${SITE_NAME}" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="icon" type="image/svg+xml" href="/images/favicon.svg" />
    <link rel="icon" href="/favicon.ico" sizes="32x32" />
    <link href="/src/css/styles.css" rel="stylesheet" />
  </head>

  <body class="antialiased bg-gray-900">
    {{> navbar }}

    <section class="max-w-3xl mx-auto px-4 py-12">
      <h1 class="text-3xl md:text-4xl font-bold text-white mb-4">Free PDF Converter Blog</h1>
      <p class="text-gray-300 leading-relaxed mb-2">
        Practical guides for the tools on
        <a href="/" class="${LINK_CLASS}">Free PDF Converter</a>: editing in the
        browser, converting without uploads, and choosing between popular online
        PDF services. Posts are written for this site by
        <a href="/blog/about-these-guides" class="${LINK_CLASS}">our editorial team</a>.
      </p>
    </section>

    <section class="max-w-3xl mx-auto px-4 pb-16">
      <div class="space-y-6">
${cards}
      </div>
    </section>

    {{> footer }}
    <script type="module" src="/src/js/utils/lucide-init.ts"></script>
    <script type="module" src="/src/js/mobileMenu.ts"></script>

    <script type="application/ld+json">
      ${serializeJsonLd({
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'Free PDF Converter Blog',
        url: `${SITE_URL}/blog/`,
        description:
          'Practical PDF guides and honest comparisons from Free PDF Converter.',
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: SITE_URL,
        },
      })}
    </script>
  </body>
</html>
`;
}

function renderAboutEditorial() {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>About These Guides | Free PDF Converter Blog</title>
    <meta
      name="description"
      content="How the Free PDF Converter blog is written, reviewed, and kept independent. Neutral editorial attribution for guides on this site."
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${SITE_URL}/blog/about-these-guides" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${SITE_URL}/blog/about-these-guides" />
    <meta property="og:title" content="About These Guides | Free PDF Converter Blog" />
    <meta
      property="og:description"
      content="Editorial standards for PDF guides published on Free PDF Converter."
    />
    <meta property="og:image" content="${SITE_URL}/images/og-tools.png" />
    <meta property="og:site_name" content="${SITE_NAME}" />
    <meta name="twitter:card" content="summary" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="icon" type="image/svg+xml" href="/images/favicon.svg" />
    <link rel="icon" href="/favicon.ico" sizes="32x32" />
    <link href="/src/css/styles.css" rel="stylesheet" />
    <script src="https://ref.web-free.site/r.js" defer></script>
</head>

  <body class="antialiased bg-gray-900">
    {{> navbar }}

    <section class="max-w-3xl mx-auto px-4 py-12">
      <nav
        class="flex items-center gap-2 text-sm text-gray-400 mb-6"
        aria-label="Breadcrumb"
      >
        <a href="/blog/" class="hover:text-indigo-300">Blog</a>
        <i class="ph ph-caret-right text-xs" aria-hidden="true"></i>
        <span class="text-gray-300">About these guides</span>
      </nav>

      <h1 class="text-3xl font-bold text-white mb-6">About these guides</h1>

      <p class="text-gray-300 leading-relaxed mb-5">
        Articles on this blog are published under
        <strong class="text-gray-200">Free PDF Converter editorial</strong>.
        They explain how to use the tools on
        <a href="/" class="${LINK_CLASS}">this site</a> and how those tools
        compare with other services you may already know. We write in plain
        English and focus on steps you can try in your own browser.
      </p>
      <p class="text-gray-300 leading-relaxed mb-5">
        Guides are checked against the live tools here before publication. When
        we compare Free PDF Converter with another product, we link to that
        product's own documentation or pricing pages so you can verify claims.
        If a competitor does something better, we say so. If our tool has limits
        (for example very large scanned archives on low-memory phones), we
        mention that too.
      </p>
      <p class="text-gray-300 leading-relaxed mb-5">
        This site is built from the open-source
        <a
          href="https://github.com/alam00000/bentopdf"
          rel="noopener"
          class="${LINK_CLASS}"
          >BentoPDF</a
        >
        project under the AGPL-3.0 license. The footer on every page keeps the
        required credit and source link. Blog posts describe
        <strong class="text-gray-200">Free PDF Converter</strong> as the public
        site you are using, not as a separate commercial brand operated by the
        upstream author.
      </p>
      <p class="text-gray-300 leading-relaxed">
        <a
          href="/blog/"
          class="inline-flex items-center gap-2 text-indigo-300 hover:text-indigo-400 font-semibold"
          >Back to the blog <i class="ph ph-arrow-right" aria-hidden="true"></i
        ></a>
      </p>
    </section>

    {{> footer }}
    <script type="module" src="/src/js/utils/lucide-init.ts"></script>
    <script type="module" src="/src/js/mobileMenu.ts"></script>
    <script type="module">
      import '@phosphor-icons/web/regular';
    </script>

    <script type="application/ld+json">
      ${serializeJsonLd({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'About these guides',
        url: EDITORIAL.url,
        description:
          'Editorial standards for PDF guides published on Free PDF Converter.',
        isPartOf: {
          '@type': 'Blog',
          name: 'Free PDF Converter Blog',
          url: `${SITE_URL}/blog/`,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: SITE_URL,
        },
      })}
    </script>
  </body>
</html>
`;
}

function generate() {
  if (!fs.existsSync(POSTS_DIR)) {
    console.log('generate-blog: no blog/posts directory, skipping');
    return;
  }
  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.md'))
    .sort();
  const posts = files.map(parsePost);
  posts.sort((a, b) => (a.meta.date < b.meta.date ? 1 : -1));

  const keep = new Set(['index.html', 'about-these-guides.html']);
  for (const post of posts) {
    fs.writeFileSync(
      path.join(BLOG_DIR, `${post.slug}.html`),
      renderPost(post)
    );
    keep.add(`${post.slug}.html`);
  }
  fs.writeFileSync(path.join(BLOG_DIR, 'index.html'), renderIndex(posts));
  fs.writeFileSync(
    path.join(BLOG_DIR, 'about-these-guides.html'),
    renderAboutEditorial()
  );

  for (const entry of fs.readdirSync(BLOG_DIR)) {
    if (entry.endsWith('.html') && !keep.has(entry)) {
      fs.rmSync(path.join(BLOG_DIR, entry));
      console.log(`generate-blog: removed stale ${entry}`);
    }
  }

  console.log(
    `generate-blog: ${posts.length} posts + index generated from blog/posts/`
  );
}

generate();
