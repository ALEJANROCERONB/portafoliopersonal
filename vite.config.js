import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// En producción Vercel ejecuta api/chat.js; esto hace lo mismo con `npm run dev`.
// La clave se lee de .env.local (ignorado por Git) y nunca llega al navegador.
function localChatApi(mode) {
  return {
    name: 'local-chat-api',
    apply: 'serve',
    configureServer(server) {
      const { OPENAI_API_KEY } = loadEnv(mode, server.config.root, 'OPENAI_')
      if (OPENAI_API_KEY) process.env.OPENAI_API_KEY = OPENAI_API_KEY

      server.middlewares.use('/api/chat', async (req, res, next) => {
        try {
          if (req.method !== 'POST') {
            res.statusCode = 405
            return res.end()
          }
          const chunks = []
          for await (const chunk of req) chunks.push(chunk)
          const { POST } = await server.ssrLoadModule('/api/chat.js')
          const response = await POST(
            new Request(`http://${req.headers.host}/api/chat`, {
              method: 'POST',
              headers: { host: req.headers.host, origin: req.headers.origin ?? '' },
              body: Buffer.concat(chunks),
            }),
          )
          res.statusCode = response.status
          res.setHeader('Content-Type', 'application/json')
          res.end(await response.text())
        } catch (error) {
          next(error)
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), localChatApi(mode)],
  server: {
    port: process.env.PORT ? Number(process.env.PORT) : 5173,
  },
}))
