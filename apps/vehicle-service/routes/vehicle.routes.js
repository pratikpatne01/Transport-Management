import express from "express";
import { addVehicle, getVehicles } from "../controllers/vehicle.controller.js";
import { verifyToken, isAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", verifyToken, getVehicles);
router.post("/", verifyToken, isAdmin, addVehicle);

export default router;
