import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';

const base = '/Portfolio/';

export default defineConfig(({ mode }) => {
  const site = loadEnv(mode, '.', 'VITE_').VITE_SITE_URL || 'https://vishal8500.github.io';
  const canonical = new URL(base, site).href;

  return {
    base,
    plugins: [react(), tailwind(), {
      name: 'portfolio-seo',
      apply: 'build',
      transformIndexHtml(html) {
        return html
          .replace(/content="\/(?:Portfolio\/)?images\/profile-960\.webp"/, `content="${canonical}images/profile-960.webp"`)
          .replace('</head>', `  <link rel="canonical" href="${canonical}">\n  <meta property="og:url" content="${canonical}">\n</head>`);
      },
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${canonical}</loc></url></urlset>`,
        });
      },
    }],
  };
});
