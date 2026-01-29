import dotenv from 'dotenv';
import express from 'express';
<<<<<<< HEAD
import router from './config/index.router.mjs';
=======
import { router } from './config/index.router.mjs';
>>>>>>> 656521b (Fixed the router pathing)
import cors from 'cors';
dotenv.config();
const mvp = express();
const port = 4242

mvp.use(cors({
  origin: 'http://localhost:4000',
  methods: ['GET','POST','PUT','DELETE','OPTIONS'],
  credentials: true
}));
mvp.use(express.json());

<<<<<<< HEAD
mvp.use("/config", router);
=======
mvp.use("/api", router);
>>>>>>> 656521b (Fixed the router pathing)

mvp.listen(port, () => {
  console.log(`Server running on port 4242 : http://localhost:${port}`);
});
