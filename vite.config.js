import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const COPYRIGHT_BANNER = `/*!
 * JRMSU ID Maker
 * Made by: Roldan Turtor
 * Copyright (c) 2026 Roldan Turtor. All rights reserved.
 *
 * Notice: This code and design were created by Roldan Turtor.
 * Unauthorized copying, reproduction, redistribution, or claiming this
 * project as your own without permission is strictly prohibited.
 */`;

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        banner: COPYRIGHT_BANNER
      }
    }
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    globals: true
  }
});
