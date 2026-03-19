import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // In GitHub Actions, VITE_BASE is set to /<repo-name>/ automatically.
  // Locally it stays '/' so dev server works normally.
  base: process.env.VITE_BASE || '/',
})
