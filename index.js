import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/auth.js";
// import auth from "./middleware/auth.js";
import issueRoutes from "./routes/issues.js";
import {auth} from "./middlewares/auth.js"


dotenv.config();
const app = express();


app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/issues", auth, issueRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT || 8080, () =>
      console.log("Server running on port 8080")
    );
  })
  .catch((err) => console.error(err));
