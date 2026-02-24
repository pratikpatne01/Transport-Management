import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';
const JWT_EXPIRES_IN = '1d';

export const generateToken = (user) => {
  if (!user || !user._id) {
    throw new Error('Invalid user data for token generation');
  }

  const payload = {
    userId: user._id.toString(), // ✅ plain value
    role: user.role              // ✅ plain value
  };

  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN
  });
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (err) {
    return null;
  }
};
