import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative paths let the site work at any address, including a project page.
export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  plugins: [react()],
  build: {
    copyPublicDir: !isSsrBuild,
    // The portfolio, and a page of its own for the film.
    rolldownOptions: isSsrBuild ? {} : { input: ['index.html', 'abheesht-yanamala/index.html'] },
  },
}))
