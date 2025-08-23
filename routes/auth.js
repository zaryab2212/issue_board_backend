import express from "express";
import { UserRegister, UserLogin, getRefreshToken, logout } from "../controllers/auth.js";

const router = express.Router();

// Register
router.post("/register",UserRegister);

// Login
router.post("/login", UserLogin);

router.get("/refresh-token", getRefreshToken);

// Logout
router.post("/logout", logout);

export default router;
