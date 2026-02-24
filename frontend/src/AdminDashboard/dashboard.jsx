import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [vehicles, setVehicles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:4000/api/vehicles", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    })
    .then(res => setVehicles(res.data))
    .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Dashboard</h1>

      {/* 🔹 ADD VEHICLE BUTTON */}
      <button
        onClick={() => navigate("/admin/add-vehicle")}
        style={{
          marginBottom: "20px",
          padding: "10px 16px",
          background: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        ➕ Add Vehicle
      </button>

      <h2>Vehicles</h2>

      {vehicles.length === 0 && <p>No vehicles found</p>}

      {vehicles.map(v => (
        <div key={v._id} style={{ marginBottom: "8px" }}>
          <strong>{v.vehicleNumber}</strong> — {v.type}
        </div>
      ))}
    </div>
  );
}
