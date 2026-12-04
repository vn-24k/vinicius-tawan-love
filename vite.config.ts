import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';

export default defineConfig({
  plugins: [
    react(),
    // Gera versões WebP/redimensionadas das imagens importadas com query (?w=...&format=webp)
    // (exclude vazio para também otimizar as fotos de public/dishes importadas via import.meta.glob)
    imagetools({ exclude: [] }),
  ],
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        // Separa bibliotecas de terceiros em chunks próprios para melhor cache no navegador
        manualChunks: {
          react: ['react', 'react-dom'],
          icons: ['lucide-react'],
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
  },
});
