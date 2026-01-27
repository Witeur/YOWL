import express from "express";

import { login } from "./connect_user.login.mjs";
import { register } from "./connect_db.register.mjs";

export const router = express.Router();

router.post("/login", login);
router.post("/register", register);

export default router;
