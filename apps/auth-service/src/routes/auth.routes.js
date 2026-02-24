import express from "express";
import { login, register, verifyOtp } from "../controllers/auth.controller.js";


const router = express.Router();

router.post("/register", register);
router.post('/verify-otp/:userId', verifyOtp);
router.post('/login', login);

export default router;
