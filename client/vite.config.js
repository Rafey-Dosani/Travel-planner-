import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Added comment to trigger dev server restart for PostCSS changes
export default defineConfig({
  plugins: [react()],
})
