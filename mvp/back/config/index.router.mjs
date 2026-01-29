import express, { Router } from "express";
<<<<<<< HEAD
// import { router as userRouter} from "./connect_user/user.mjs"
import { router as userRouter } from "./src/connect_user/user.mjs"
=======
import { router as userRouter} from './src/connect_user/user.mjs';

>>>>>>> 656521b (Fixed the router pathing)
const router = Router();

router.use("/", userRouter);

export default router;
