import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <button onClick={() => navigate("/admin/add-vehicle")}>
      Add Vehicle
    </button>
  );
};

export default Dashboard;
