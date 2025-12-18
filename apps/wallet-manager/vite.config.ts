import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
    plugins: [
        react(),
        federation({
            name: 'wallet_mfe',
            filename: 'remoteEntry.js',
            exposes: {
                './App': './src/App.tsx',
            },
            shared: {
                // CONFIGURACIÓN ESTÁNDAR PARA MFEs (Remote)
                // NO usar 'eager: true'. Usar 'import: false' para forzar el uso de la instancia del host.
                react: { singleton: true, requiredVersion: '^18.3.1', import: false },
                'react-dom': { singleton: true, requiredVersion: '^18.3.1', import: false },
                'react-i18next': { singleton: true, requiredVersion: '^15.0.0', import: false }
            },
        }),
    ],
    build: {
        target: 'esnext',
        modulePreload: false,
        minify: true,
        cssCodeSplit: false // Importante para evitar problemas de carga de CSS
    },
    base: '/mfe/wallet-manager/',
});
