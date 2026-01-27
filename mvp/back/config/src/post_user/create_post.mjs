import express from 'express'
import jwt from 'jsonwebtoken'
import { dbconnect } from './connect.mjs'

const router = express.Router()

router.post('/createpost', async (req, res) => {
  try {
    const { title, content, sub_title } = req.body

    let userId
    try {
      const token = req.headers.authorization?.split(' ')[1]
      if (!token) return res.status(401).json({ error: 'Unauthorized' })

      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      userId = decoded?.id
    } catch {
      return res.status(401).json({ error: 'Invalid token' })
    }


    const db = await dbconnect()

    await db.query(
      'INSERT INTO posts (title, sub_title, content, user_id) VALUES (?, ?, ?, ?)',
      [title, sub_title || null, content, userId]
    )

    res.status(201).json({ success: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Database error' })
  }
})

export default router




