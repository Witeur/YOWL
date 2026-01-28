import express, { Router } from "express";
import { router as userRouter} from './src/connect_user/user.mjs';

const router = Router();

router.use("/config", userRouter);

export default router;
