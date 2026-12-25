import express from 'express'
import cors from 'cors'
import { env } from './config/env.js'
import healthRoutes from './routes/healthRoutes.js'
import questionRoutes from './routes/questionRoutes.js'
import participantRoutes from './routes/participantRoutes.js'

const app = express()

app.use(cors({ origin: env.corsOrigin }))
app.use(express.json())

app.use('/api/health', healthRoutes)
app.use('/api/questions', questionRoutes)
app.use('/api/participants', participantRoutes)

app.listen(env.port, () => {
  console.log(`MedCert Backend running on http://localhost:${env.port}`)
})
