import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Load env variables for dev server usage only. Do NOT inject secrets into the client bundle.
  const env = loadEnv(mode, process.cwd(), '');

  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [react()],
    // IMPORTANT: Do not serialize secrets into the client bundle. If you need to call
    // private APIs (e.g. Gemini), call them from a server-side endpoint or serverless function.
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    }
  };
});
