import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    // Relative base path so built assets load cleanly on GitHub Pages
    // (whether hosted at a user root or a project subpath like /foodie-hub/).
    base: './',
    plugins: [
      react(),
      // Copies static images/ and .nojekyll into dist/ for production & GitHub Pages
      {
        name: 'copy-static-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const imagesDir = path.resolve(__dirname, 'images');
          const distImagesDir = path.resolve(distDir, 'images');
          if (fs.existsSync(distDir) && fs.existsSync(imagesDir)) {
            fs.cpSync(imagesDir, distImagesDir, {recursive: true, force: true});
          }
          const nojekyllPath = path.resolve(__dirname, '.nojekyll');
          if (fs.existsSync(distDir) && fs.existsSync(nojekyllPath)) {
            fs.copyFileSync(nojekyllPath, path.resolve(distDir, '.nojekyll'));
          }
        },
      },
    ],
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
