// frontend/vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],

  // 关键配置（Vercel 必备）
  base: '/',                         // 部署到根路径（Vercel 默认就是这个）
  build: {
    outDir: 'dist',                  // 输出目录必须是 dist（vercel.json 里会读取）
    assetsDir: 'assets',
    sourcemap: true,                 // 生产可开，方便调试
    rollupOptions: {
      output: {
        // 防止分包导致 404（可选）
        manualChunks: undefined,
      },
    },
  },

  // 路径别名（可选，但强烈推荐）
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },

  // 防止某些旧依赖报错
  optimizeDeps: {
    include: ['react', 'react-dom', 'wagmi', 'viem', '@rainbow-me/rainbowkit'],
  },

  server: {
    port: 5173,
    host: true,                      // 本地支持局域网访问
  },
})