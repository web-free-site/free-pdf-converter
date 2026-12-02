import fs from 'fs';
import path from 'path';

/**
 * Route slugs that resolve to real pages in dist: top-level `*.html` and
 * single-segment directories that contain `index.html` (e.g. how-to guides).
 */
export function collectDistRouteSlugs(distDir) {
  const slugs = new Set();
  if (!fs.existsSync(distDir)) return slugs;

  for (const entry of fs.readdirSync(distDir)) {
    const full = path.join(distDir, entry);
    const stat = fs.statSync(full);
    if (stat.isFile() && entry.endsWith('.html')) {
      slugs.add(entry.replace(/\.html$/, ''));
      continue;
    }
    if (!stat.isDirectory() || entry.startsWith('.')) continue;
    if (fs.existsSync(path.join(full, 'index.html'))) {
      slugs.add(entry);
    }
  }

  return slugs;
}
