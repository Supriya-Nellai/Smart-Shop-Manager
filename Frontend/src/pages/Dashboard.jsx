import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";
import api from "../lib/api";

function Dashboard() {
  const { user } = useAuth();

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

const checkBackend = async () => {
  try {
    const response = await api.get("/api/me");
    alert(response.data.message);
  } catch (error) {
    alert(error.response?.data?.detail || "Request failed");
  }
};

return (
    <div>
      <h1>Smart Shop Manager</h1>
      <h2>Welcome to your Dashboard</h2>
      <p>Email: {user?.email}</p>
      <button onClick={handleLogout}>Logout</button>
      <button onClick={checkBackend}>
  Check Backend Authentication
</button>
    </div>
  );
}

export default Dashboard;