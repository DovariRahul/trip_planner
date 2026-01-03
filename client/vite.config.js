import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    server: {
        host: true,
        port: 5173,
        proxy: {
            '/api': 'http://127.0.0.1:5000'
        },
        allowedHosts: [
            'valentin-dirgelike-noncommunally.ngrok-free.dev',
            '.ngrok-free.dev',  // Allow all ngrok-free.dev subdomains
            '.ngrok.io',        // Allow all ngrok.io subdomains (if using paid ngrok)
            'localhost'
        ]
    }
})
