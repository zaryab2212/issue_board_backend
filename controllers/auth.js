import User from "../models/user.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";



export const UserRegister =  async (req, res) => {
    try {
      const { name, email, password } = req.body;
      console.log("Ad",name);
      if (!name || !email || !password)
        return res.status(400).json({ message: "All fields required" });
  
      const exists = await User.findOne({ email });
      if (exists)
        return res.status(400).json({ message: "Email already registered" });
  
      let hashedPassword =  await bcrypt.hash(password, 10)
      if(!hashedPassword)
        return res.status(400).json({ message: "Failed to hash password" });
  
      const user = new User({ name, email, password: hashedPassword });
      await user.save();
  
      res.status(201).json({ message: "User registered successfully" });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

export const UserLogin = async (req, res) => {
    try {
      console.log(req.body);
      const { email, password } = req.body;
  
      const user = await User.findOne({ email });
      if (!user) return res.status(400).json({ message: "Invalid credentials" });
  
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch)
        return res.status(400).json({ message: "Invalid credentials" });
  
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: "1h",
      });
  
      res.json({
        token,
        user: { id: user._id, name: user.name, email: user.email },
      });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }