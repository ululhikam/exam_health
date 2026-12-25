import { Router } from 'express'
import { db } from '../data/store.js'

const router = Router()

router.get('/', (_req, res) => {
  res.json({ participants: db.participants })
})

router.get('/:id', (req, res) => {
  const record = db.participants.find((p) => p.id === req.params.id)
  if (!record) {
    return res.status(404).json({ error: 'Data peserta tidak ditemukan.' })
  }
  return res.json(record)
})

router.post('/submit', (req, res) => {
  const { id, participant, moduleResults, averageScore } = req.body
  if (!participant?.fullName) {
    return res.status(400).json({ error: 'Data peserta wajib diisi.' })
  }

  const record = {
    id: id || `p-${Date.now()}`,
    participant,
    moduleResults: moduleResults || {},
    averageScore: Number(averageScore) || 0,
    updatedAt: new Date().toISOString(),
  }

  const idx = db.participants.findIndex((p) => p.id === record.id)
  if (idx >= 0) {
    db.participants[idx] = record
  } else {
    db.participants.unshift(record)
  }

  return res.status(201).json(record)
})

export default router
