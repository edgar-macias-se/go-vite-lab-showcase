import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'lab_shell',
      remotes: {
        docs_mfe: '/mfe/docs/remoteEntry.js',
        wallet_mfe: '/mfe/wallet-manager/remoteEntry.js',
      },
      shared: {
        react: { singleton: true, eager: true, requiredVersion: '^18.3.1' },
        'react-dom': { singleton: true, eager: true, requiredVersion: '^18.3.1' },
        'react-router-dom': { singleton: true, eager: true, requiredVersion: '^6.26.0' },
        'react-i18next': { singleton: true, eager: true, requiredVersion: '^15.0.0' }
      }
    }),
  ],
  build: { target: 'esnext', modulePreload: false, minify: true, cssCodeSplit: false },
  base: '/'
});
