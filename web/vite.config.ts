import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // mesma porta que o react-scripts usava
    port: 3000,
  },
});
