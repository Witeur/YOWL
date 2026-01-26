import { Router } from "express";
import userRouter from "./user.mjs";

const router = Router();

router.use("/users", userRouter);

export default router;
