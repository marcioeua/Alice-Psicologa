// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.seudominio.com.br',
  // build de pré-visualização (páginas .html com links relativos)
  ...(process.env.PREVIEW_BUILD ? { build: { format: 'file', assets: 'assets' }, outDir: './dist-preview' } : {}),
});
