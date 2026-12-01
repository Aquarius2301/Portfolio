import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          const path = id.replace(/\\/g, '/')
          if (path.includes('/@ant-design/icons')) return 'icons-vendor'
          if (path.includes('/react/') || path.includes('/react-dom/') || path.includes('/scheduler/')) return 'react-vendor'
          if (path.includes('/antd/') || path.includes('/@ant-design/') || path.includes('/rc-') || path.includes('/dayjs/')) return 'antd-vendor'
          return 'vendor'
        }
      }
    }
  }
})
