import express from 'express'
import jwt from 'jsonwebtoken'
import { dbconnect } from './connect.mjs'

const router = express.Router()

router.get('/display', async (req, res) => {
  try {
    const { title, description} = req.body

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
      'SELECT * FROM mission WHERE title = ?, description = ?',
      [title, description]
    )

    res.status(201).json({ success: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Database error' })
  }
})

export default router