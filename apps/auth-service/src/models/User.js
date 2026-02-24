import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, default: 'USER' },

  isVerified: {
    type: Boolean,
    default: false
  },

  otp: String,
  otpExpiresAt: Date

}, { timestamps: true });

export default mongoose.model('User', userSchema);
