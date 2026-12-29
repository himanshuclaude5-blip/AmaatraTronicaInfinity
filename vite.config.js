import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  plugins: [react()],
  build: {
    modulePreload: false,
    // One real stylesheet, linked in the page head.
    cssCodeSplit: false,
    chunkSizeWarningLimit: 1400,
    // The browser bundle is one classic script, so the pages also work opened straight from disk.
    rolldownOptions: { output: isSsrBuild ? { codeSplitting: false } : { format: 'iife', codeSplitting: false } },
  },
}));
