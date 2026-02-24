import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes.js';
import cors from 'cors';
import connectDB from '../config/dbConnect.js';

dotenv.config(); // .env file load karta hai

const app = express();
app.use(cors());
// JSON body read karne ke liye
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

// MongoDB connection
connectDB();

const PORT = process.env.PORT || 5000;
