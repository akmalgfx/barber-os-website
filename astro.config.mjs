// @ts-check
import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, REDIRECTS } from './src/data/site.ts';

// Served from the domain root by default. GitHub Pages serves the site under /barber-os-website,
// so its deploy workflow sets BASE_PATH (and SITE_URL) for the build.
const base = (process.env.BASE_PATH || '/').replace(/\/$/, '');

// Pages and components link with root paths ("/pricing", "/img/…"). When the site is built under a
// base path, this prefixes those links in the finished HTML, so the source never has to know.
function prefixRootLinks() {
  return {
    name: 'prefix-root-links',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        if (!base) return;
        const skip = base.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const attr = new RegExp(`(\\s(?:href|src|action|poster)=")/(?!/|${skip}(?:/|"))`, 'g');
        const walk = async (d) => {
          for (const e of await readdir(d, { withFileTypes: true })) {
            const p = join(d, e.name);
            if (e.isDirectory()) await walk(p);
            else if (e.name.endsWith('.html')) await writeFile(p, (await readFile(p, 'utf8')).replace(attr, `$1${base}/`));
          }
        };
        await walk(fileURLToPath(dir));
      },
    },
  };
}

// After each build, writes the files search engines and AI assistants look for, from the pages
// that were actually built: sitemap.xml (every indexable page), robots.txt, llms.txt (a plain
// summary of the site with links) and _redirects (old live URLs → new pages, for Netlify or
// Cloudflare Pages). Pages marked noindex are left out.
function searchFiles() {
  return {
    name: 'search-files',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const out = fileURLToPath(dir);
        const pages = [];
        const walk = async (d, rel) => {
          for (const e of await readdir(d, { withFileTypes: true })) {
            if (e.isDirectory()) { if (e.name !== '_astro') await walk(join(d, e.name), `${rel}/${e.name}`); continue; }
            if (e.name !== 'index.html') continue;
            const html = await readFile(join(d, e.name), 'utf8');
            // Pages that ask to stay out of search (login, 404) use "noindex, follow"; leave them out.
            if (html.includes('<meta name="robots" content="noindex, follow"')) continue;
            const get = (re) => (html.match(re)?.[1] ?? '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
            pages.push({
              path: rel || '/',
              title: get(/<title>([^<]*)<\/title>/),
              description: get(/<meta name="description" content="([^"]*)"/),
            });
          }
        };
        await walk(out, '');
        pages.sort((a, b) => (a.path === '/' ? -1 : b.path === '/' ? 1 : a.path.localeCompare(b.path)));
        const url = (p) => `${SITE.url}${p === '/' ? '/' : p}`;

        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
          .map((p) => `  <url><loc>${url(p.path)}</loc></url>`).join('\n')}\n</urlset>\n`;
        await writeFile(join(out, 'sitemap.xml'), sitemap);

        await writeFile(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

        const features = pages.filter((p) => p.path.startsWith('/features/'));
        const other = pages.filter((p) => !p.path.startsWith('/features/'));
        const line = (p) => `- [${p.title.replace(/ \| Barber-OS$/, '')}](${url(p.path)}): ${p.description}`;
        const llms = [`# ${SITE.name}`, '', `> ${SITE.description}`, '', '## Pages', '', ...other.map(line), '', '## Features', '', ...features.map(line), ''].join('\n');
        await writeFile(join(out, 'llms.txt'), llms);

        await writeFile(join(out, '_redirects'), REDIRECTS.map(([from, to]) => `${from} ${to} 301`).join('\n') + '\n');
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  // Production domain by default; the GitHub Pages workflow overrides it for the preview build.
  site: process.env.SITE_URL || 'https://www.barber-os.com',
  base: base || '/',
  devToolbar: { enabled: false },
  integrations: [prefixRootLinks(), searchFiles()],
});
