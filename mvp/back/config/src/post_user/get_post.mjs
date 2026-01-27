import express from 'express'
import { dbconnect } from './connect.mjs'

const router = express.Router()

router.get('/getpost', async (req, res) => {
  try {
    const db = await dbconnect();

    const [posts] = await db.query(
      'SELECT mission_id, title, description, reward_point FROM mission'
    );

    res.status(200).json(missions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

export default router