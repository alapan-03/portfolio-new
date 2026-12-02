import { defineConfig, transformWithOxc } from 'vite';
import react from '@vitejs/plugin-react';

function jsxInJavaScript(mode) {
  return {
    name: 'portfolio:jsx-in-javascript',
    enforce: 'pre',
    async transform(code, id) {
      const filename = id.split('?')[0].replaceAll('\\', '/');
      if (!filename.includes('/src/') || !filename.endsWith('.js')) return null;

      return transformWithOxc(code, filename, {
        lang: 'jsx',
        jsx: {
          development: mode === 'development',
          importSource: 'react',
          refresh: false,
          runtime: 'automatic',
        },
        sourcemap: true,
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  appType: 'spa',
  plugins: [jsxInJavaScript(mode), react({ include: /\.[jt]sx?$/ })],
  define: {
    'process.env.NODE_ENV': JSON.stringify(mode),
    'process.env.PUBLIC_URL': JSON.stringify(''),
  },
  optimizeDeps: {
    include: ['gsap/dist/gsap', 'gsap/dist/ScrollTrigger', 'react', 'react-dom/client'],
    noDiscovery: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
  test: {
    clearMocks: true,
    css: true,
    environment: 'jsdom',
    environmentOptions: {
      jsdom: {
        url: 'https://portfolio-flowpop.netlify.app/',
      },
    },
    globals: true,
    setupFiles: './src/setupTests.js',
  },
}));
