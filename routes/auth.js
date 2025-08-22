import express from "express";
import { UserRegister, UserLogin } from "../controllers/auth.js";

const router = express.Router();

// Register
router.post("/register",UserRegister);

// Login
router.post("/login", UserLogin);

export default router;
