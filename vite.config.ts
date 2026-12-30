import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative paths let the site work at any address, including a project page.
export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  plugins: [react()],
  build: { copyPublicDir: !isSsrBuild },
}))
