import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const apiTarget = process.env.VITE_API_URL || 'http://127.0.0.1:4000'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    server: {
        host: '0.0.0.0',
        port: Number(process.env.PORT) || 5173,
        proxy: {
            '/api': apiTarget
        },
        middlewareMode: false
    },
    preview: {
        host: '0.0.0.0',
        port: Number(process.env.PORT) || 4173
    }
})
