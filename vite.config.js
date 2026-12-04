import { defineConfig } from 'vite';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));

// Clean URLs in dev (Bolt preview) and `vite preview`:
// /price-guide and /guide-price both serve Page 2.
// (In production the Cloudflare Worker handles this via html_handling
// "auto-trailing-slash", and guide-price.html redirects to /price-guide.)
const CLEAN_ROUTES = {
  '/price-guide': '/price-guide.html',
  '/price-guide/': '/price-guide.html',
  '/guide-price': '/price-guide.html',
  '/guide-price/': '/price-guide.html',
};

function rewrite(req, _res, next) {
  if (req.url) {
    const [path, query] = req.url.split('?');
    const target = CLEAN_ROUTES[path];
    if (target) req.url = target + (query ? `?${query}` : '');
  }
  next();
}

const cleanUrls = {
  name: 'clean-urls',
  configureServer(server) {
    server.middlewares.use(rewrite);
  },
  configurePreviewServer(server) {
    server.middlewares.use(rewrite);
  },
};

export default defineConfig({
  plugins: [cleanUrls],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        priceGuide: resolve(root, 'price-guide.html'),
        guidePrice: resolve(root, 'guide-price.html'),
        notFound: resolve(root, '404.html'),
      },
    },
  },
});
