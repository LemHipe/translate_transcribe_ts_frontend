import { Routes, Route } from "react-router-dom";
import { LoginForm } from "./pages/auth/login-form";
import Home from "./pages/dashboard/dashboard";
import UserManagementPage from "./pages/users/index"

function App() {
  return (
    <main>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/UserManagement" element={<UserManagementPage />} />
      </Routes>
    </main>
  );
}

export default App;
