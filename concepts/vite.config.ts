import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig(({ mode }) => ({
  plugins: [tailwindcss(), viteSingleFile()],
  build: {
    target: 'es2022',
    ...(mode === 'migration' ? { emptyOutDir: false, rollupOptions: { input: 'migration.html' } } : {}),
  },
}))
