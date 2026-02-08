import express from 'express'
import cors from 'cors'
import { detectPhishing } from './utils/phishingDetector.js'

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'CyberShield API is running' })
})

// Phishing detection endpoint
app.post('/api/detect', (req, res) => {
  try {
    const { text, userEmail } = req.body

    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Invalid input' })
    }

    const result = detectPhishing(text)

    // Log the request (in production, save to database)
    console.log(`[${new Date().toISOString()}] Detection request from ${userEmail}`)
    console.log(`Score: ${result.score}, Verdict: ${result.verdict}`)

    res.json({
      score: result.score,
      verdict: result.verdict,
      reasons: result.reasons,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Detection error:', error)
    res.status(500).json({ error: 'Detection failed' })
  }
})

// Endpoint to get detection history (placeholder)
app.get('/api/history', (req, res) => {
  res.json({
    message: 'History feature coming soon',
    detections: []
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' })
})

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err)
  res.status(500).json({ error: 'Internal server error' })
})

// Start server
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════════╗
║           🛡️  CYBERSHIELD SERVER STARTED 🛡️                  ║
║                                                               ║
║  Backend API: http://localhost:${PORT}                            ║
║  Frontend: http://localhost:5173                             ║
║  Health Check: http://localhost:${PORT}/api/health                ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
  `)
})
