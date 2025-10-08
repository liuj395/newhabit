import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 如需在 GitHub Pages 子路径（/repo）下发布，设置 base: '/repo/'
export default defineConfig({
  plugins: [react()],
  base: '',
  build: {
    outDir: 'dist'
  }
});