import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import { protect } from "../middleware/authmiddleware.js"; // ✅ import middleware

const router = express.Router();


// ================= REGISTER =================
router.post("/register", async (req, res) => {
  console.log("📥 Register request received:", req.body);

  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      console.log("❌ Missing required fields");
      return res.status(400).json({
        message: "Missing required fields",
        received: {
          name: !!name,
          email: !!email,
          password: !!password,
        },
      });
    }

    // Check if user exists
    console.log("🔍 Checking for existing user with email:", email);
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log("❌ User already exists with email:", email);
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    console.log("🔐 Hashing password...");
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    console.log("👤 Creating new user:", { name, email });
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });

    // Save user
    console.log("💾 Saving user to database...");
    const savedUser = await newUser.save();
    console.log("✅ User saved successfully:", savedUser._id);

    // ✅ Create token immediately after register (IMPORTANT)
    const payload = {
      id: savedUser._id,
      email: savedUser.email,
      name: savedUser.name,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(201).json({
      message: "User registered successfully",
      token,
      user: {
        id: savedUser._id,
        name: savedUser.name,
        email: savedUser.email,
      },
    });

  } catch (error) {
    console.error("❌ Registration error:", error);

    res.status(500).json({
      message: "Server error during registration",
      error: error.message,
    });
  }
});


// ================= LOGIN =================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    // Create JWT
    const payload = {
      id: user._id,
      email: user.email,
      name: user.name,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});


// ================= TOKEN VERIFY (NEW ✅) =================
router.get("/verify", protect, async (req, res) => {
  try {
    res.status(200).json({
      message: "Token verified successfully",
      user: req.user, // comes from middleware
    });
  } catch (error) {
    res.status(500).json({ message: "Verification failed" });
  }
});


export default router;