import nodemailer from "nodemailer";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { getOTPEmailTemplate } from "../../templates/otpTemplate.js";

dotenv.config();

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// 🔐 Generate OTP
const generateOTP = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

// ✅ Send OTP Email
export const sendVerificationOTP = async (email) => {
  const otp = generateOTP();
  const hashedOTP = await bcrypt.hash(otp, 10);

  const mailOptions = {
    from: `"Transportation" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Email Verification OTP",
    html: getOTPEmailTemplate(otp),
  };

  await transporter.sendMail(mailOptions);
  console.log("OTP sent to", email);

  return hashedOTP; // 👈 store this in DB
};
