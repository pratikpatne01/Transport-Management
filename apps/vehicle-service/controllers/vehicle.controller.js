import Vehicle from "../models/vehicle.model.js";

// ➕ Add Vehicle (ADMIN)
export const addVehicle = async (req, res) => {
  try {
    const { vehicleNumber, type, capacity } = req.body;

    const existingVehicle = await Vehicle.findOne({ vehicleNumber });
    if (existingVehicle) {
      return res.status(400).json({ message: "Vehicle already exists" });
    }

    const vehicle = await Vehicle.create({
      vehicleNumber,
      type,
      capacity
    });

    res.status(201).json({
      message: "Vehicle added successfully",
      vehicle
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📄 Get Vehicles
export const getVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find();
    res.status(200).json(vehicles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
