import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "react-native$": "react-native-web",
      'react-native': 'react-native-web',
      'rn-skeleton-builder': path.resolve(__dirname, '../../packages/rn-skeleton-builder/src'),
      
    }
  },
  define: {
    global: 'globalThis', // 👈 Fix global is not defined
  },
  optimizeDeps: {
    include: ['react-native-web'], // force react-native-web to be pre-bundled
    exclude: ['react-native'],     // ensure react-native itself is never bundled
    force: true, // force re-bundling to ensure latest changes are picked up
  },
  esbuild: {
    jsx: 'automatic',
    loader: 'tsx',
    include: /src\/.*\.[tj]sx?$/, // only your src
  },
})
