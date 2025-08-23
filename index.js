import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/auth.js";
// import auth from "./middleware/auth.js";
import issueRoutes from "./routes/issues.js";
import {auth} from "./middlewares/auth.js"
import { dbConnection } from "./connection/dbConnection.js";
import rateLimit from "express-rate-limit";



dotenv.config();
const app = express();

const limiter = rateLimit({
  windowMs: 5 * 60 * 1000,
  max: 60, 
  message:  { 
    success: false, 
    message: "Too many requests, please try again later.", 
    code: 429 
  },
  standardHeaders: true, 
  legacyHeaders: false, 
});


app.use(cors({
  origin:[ "http://localhost:3000", "*"],
  credentials: true,
}));
app.use(limiter);
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/issues", auth, issueRoutes);

dbConnection();

app.listen(process.env.PORT || 8080, () =>
  console.log("Server running on port 8080")
);