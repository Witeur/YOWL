import express from 'express'
import jwt from 'jsonwebtoken'
import { dbconnect } from './connect.mjs'

const router = express.Router()

router.post('/unlock', async (req, res) => {
  try {
    const {mission_id} = req.body
    if (!mission_id) {
      return res.status(400).json({ error: 'Mission ID is required' })
    }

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

    const [result] = await db.query(
      'INSERT IGNORE INTO user_mission (user_id, mission_id) VALUES (?, ?)',
      [userId, mission_id]
    )

    res.status(200).json({ success: true , unlocked: result.affectedRows === 1})
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Database error' })
  }
})

export default router




