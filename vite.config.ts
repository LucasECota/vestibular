import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// No GitHub Pages o site fica em /vestibular/; localmente fica na raiz.
const base = process.env.GITHUB_ACTIONS ? '/vestibular/' : '/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    // cópias de trabalho de sessões paralelas do Claude Code não entram nos testes
    exclude: ['**/node_modules/**', '**/dist/**', '.claude/**'],
  },
})
