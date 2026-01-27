import express from 'express'
import jwt from 'jsonwebtoken'
import { dbconnect } from './connect.mjs'

const router = express.Router()

router.post('/editpost', async (req, res) => {
  try {
    const { id, title, content, sub_title } = req.body;
    if (!id) return res.status(400).json({ error: 'Post ID is required' });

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
      'UPDATE posts SET title = ?, sub_title = ?, content = ? WHERE id = ? and user_id = ?',
      [title, sub_title || null, content, id, user_id]
    )

    res.status(200).json({ success: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Database error' })
  }
})

export default router