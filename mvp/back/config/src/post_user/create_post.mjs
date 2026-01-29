
import { dbconnect } from '../connect_user/connect.mjs'

export async function createpost(req, res){
  try {
    const { title, content, sub_title } = req.body
    const user_id = req.user.user_id 

    const db = await dbconnect()

    await db.query(
      'INSERT INTO post (title, sub_title, content, user_id) VALUES (?, ?, ?, ?)',
      [title, sub_title || null, content, user_id]
    )

    res.status(201).json({ success: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Database error' })
  }
};




