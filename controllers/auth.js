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

      const refreshToken = jwt.sign({ id: user._id }, "zaryab_secret", {
        expiresIn: "7d",
      });
  
      user.refreshToken = refreshToken;
      await user.save();

      res.status(200).cookie("refreshToken", refreshToken, {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000,
      }).json({
        token,
        user: { id: user._id, name: user.name, email: user.email },
      });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

export const getRefreshToken = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;
        if (!refreshToken) return res.status(401).json({ message: "Unauthorized" });

        const user = await User.findOne({ refreshToken });
        if (!user) return res.status(401).json({ message: "Unauthorized" });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "1h",
          });

        res.status(200).json({ token });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

export const logout = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;
        if (refreshToken) {
            const user = await User.findOne({ refreshToken });
            if (user) {
                user.refreshToken = undefined;
                await user.save();
            }
        }
        
        res.clearCookie('refreshToken', {
            httpOnly: true,
            sameSite: 'strict'
        });
        
        res.status(200).json({ message: "Logged out successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}