import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// IMPORTANTE: cambiá "bienestar-app" por el nombre real de tu repo de GitHub
// para que los archivos carguen bien en GitHub Pages (username.github.io/NOMBRE-REPO/)
export default defineConfig({
  base: '/bienestar-app/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Mi día',
        short_name: 'Mi día',
        description: 'Registro diario personal',
        theme_color: '#78A84E',
        background_color: '#F6F8F3',
        display: 'standalone',
        start_url: '/bienestar-app/',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
    }),
  ],
})
