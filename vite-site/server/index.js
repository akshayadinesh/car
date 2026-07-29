import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 3001

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'vite-site-backend',
    port: PORT,
    time: new Date().toISOString(),
  })
})

app.get('/api/hello', (_req, res) => {
  res.json({
    message: 'Hello from the rear end',
    frontendPort: 5173,
    backendPort: PORT,
  })
})

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`)
})
