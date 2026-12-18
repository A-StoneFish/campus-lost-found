import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
export default defineConfig({
  base: './',
  plugins: [vue()],
  build: {
    outDir: 'docs',
    assetsInlineLimit: 0,
    rollupOptions: { output: { entryFileNames: 'app.js', assetFileNames: 'assets/[name][extname]' } },
  },
})
