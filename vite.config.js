import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// 仓库名为 <username>.github.io 时 base 保持 '/'；
// 若部署到普通仓库（如 /portfolio），改为 base: '/portfolio/'
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
})
