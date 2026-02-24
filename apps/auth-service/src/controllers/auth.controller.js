import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import { sendVerificationOTP } from './EmailController.js';     
import { generateToken } from '../../config/token.js';

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ Send OTP & get hashed OTP
    const hashedOTP = await sendVerificationOTP(email);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      otp: hashedOTP,
      otpExpiresAt: new Date(Date.now() + 10 * 60 * 1000),
      isVerified: false,
    });

    res.status(201).json({
      message: "Registration successful. OTP sent to email.",
      userId: user._id,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
export const verifyOtp = async (req, res) => {
  const { userId } = req.params;
  const { otp } = req.body;

  const user = await User.findById(userId);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (user.isVerified) {
    return res.status(400).json({ message: "User already verified" });
  }

  // ⏰ OTP expiry check
  if (user.otpExpiresAt < new Date()) {
    return res.status(400).json({ message: "OTP expired" });
  }

  // ✅ CORRECT OTP COMPARISON
  const isOtpValid = await bcrypt.compare(otp, user.otp);
  if (!isOtpValid) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  // ✅ SUCCESS
  user.isVerified = true;
  user.otp = null;
  user.otpExpiresAt = null;
  await user.save();

  res.status(200).json({ message: "User verified successfully" });
};
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.isVerified) {
      return res.status(403).json({ message: "Please verify OTP first" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = generateToken(user);

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
      },
    });

  } catch (err) {
    console.error("LOGIN ERROR 👉", err);
    res.status(500).json({ message: "Server error" });
  }
};