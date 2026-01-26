import express from "express";

import { addUser } from "./user.query.mjs";
import { loginUser } from "./user.login.mjs";

export const router = express.Router();

router.post("/register", addUser);

router.post("/login", loginUser);

export default router;
