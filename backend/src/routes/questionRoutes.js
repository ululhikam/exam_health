import { Router } from 'express'
import { db } from '../data/store.js'

const router = Router()

router.get('/:moduleId', (req, res) => {
  const { moduleId } = req.params
  const questions = db.questionsByModule[moduleId] || []
  res.json({ moduleId: Number(moduleId), questions })
})

router.post('/:moduleId', (req, res) => {
  const { moduleId } = req.params
  const { question, options, correctAnswer, explanation, videoUrl } = req.body

  if (!question || !Array.isArray(options) || options.length < 2) {
    return res.status(400).json({ error: 'Data soal tidak valid.' })
  }

  if (!db.questionsByModule[moduleId]) {
    db.questionsByModule[moduleId] = []
  }

  const list = db.questionsByModule[moduleId]
  const newItem = {
    id: `${moduleId}-q-${Date.now()}`,
    number: list.length + 1,
    question: String(question).trim(),
    options: options.map((o) => String(o).trim()),
    correctAnswer: Number(correctAnswer) || 0,
    explanation: String(explanation || '').trim(),
    videoUrl: String(videoUrl || '').trim(),
  }

  list.push(newItem)
  return res.status(201).json(newItem)
})

router.put('/:moduleId/:id', (req, res) => {
  const { moduleId, id } = req.params
  const list = db.questionsByModule[moduleId] || []
  const idx = list.findIndex((q) => q.id === id)

  if (idx === -1) {
    return res.status(404).json({ error: 'Soal tidak ditemukan.' })
  }

  list[idx] = {
    ...list[idx],
    ...req.body,
    id: list[idx].id,
    number: list[idx].number,
  }

  return res.json(list[idx])
})

router.delete('/:moduleId/:id', (req, res) => {
  const { moduleId, id } = req.params
  const list = db.questionsByModule[moduleId] || []
  const filtered = list.filter((q) => q.id !== id).map((q, i) => ({ ...q, number: i + 1 }))
  db.questionsByModule[moduleId] = filtered
  return res.json({ deleted: true, count: filtered.length })
})

export default router
