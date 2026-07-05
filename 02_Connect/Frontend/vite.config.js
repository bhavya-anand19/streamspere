import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  server: {
    proxy: {
      //proxy na sirf ye url ko api me append karega balki server ko lgega ki request isi url se aa rhi hai. which means server is at port 3000 and proxy se server ko lagega ki port 3000 se hi api ki request aa rhi h
      '/api': 'http://localhost:3000'
    },
  },
  plugins: [react()],
})
