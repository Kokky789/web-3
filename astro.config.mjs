import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  output: 'server',
  adapter: vercel({
    webAnalytics: { enabled: true },
    maxDuration: 10,
  }),
  site: 'https://แผ่นทองมงคล.com',
  compressHTML: true,
  devToolbar: { enabled: false },
  vite: {
    optimizeDeps: {
      noDiscovery: true,
      include: [],
    },
    ssr: {
      external: ['aria-query', 'axobject-query'],
    },
  },
});
