import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // Standard configuration plugin fallback

export default defineConfig({
  plugins: [react()],
  base: './', // Forces relative path asset routing so WebViews can see bundle files
  server: {
    host: true, // Automatically broadcasts over 0.0.0.0 for your mobile network
    port: 5173,
  }
})