import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import GroupDashboard from "./pages/GroupDashboard";
import GroupDetails from "./pages/GroupDetails";


function App() {
  return (
    <Routes>
      {/* Login Page */}
      <Route path="/" element={<Login />} />

      {/* Register Page */}
      <Route path="/register" element={<Register />} />

      {/* Dashboard Page */}
      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/groups" element={<GroupDashboard />}
/>

   <Route
  path="/groups/:id"
  element={<GroupDetails />}
/>
    </Routes>
    

  );
}

export default App;