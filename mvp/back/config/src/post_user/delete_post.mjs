import express from 'express'
import jwt from 'jsonwebtoken'
import { dbconnect } from './connect.mjs'

const router = express.Router()

router.delete('/deletepost', async (req, res) => {
  try {
    let userId
    try {
      const token = req.headers.authorization?.split(' ')[1]
      if (!token) return res.status(401).json({ error: 'Unauthorized' })

      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      userId = decoded?.id
    } catch {
      return res.status(401).json({ error: 'Invalid token' })
    }

    const { id } = req.body;
    if (!id) return res.status(400).json({ error: 'Post ID is required' });
    const db = await dbconnect()

    await db.query(
      'DELETE * from posts WHERE user_id = ? and id = ?',
      [user_id, id]
    )

     if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Post not found or not yours' });
    }

    res.status(200).json({ success: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Database error' })
  }
})

export default router