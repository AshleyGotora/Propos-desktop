  import { Route, Routes } from "react-router-dom";
import LoginForm from "./components/LoginForm";
import { ChangeDefaultPasswordForm } from "./components/ChangeDefaultPasswordForm";

  export default function App() {
    return (
      <Routes>
        <Route 
          path="/" 
          element={<LoginForm />} 
        />
        <Route 
          path="/must-change-password" 
          element={<ChangeDefaultPasswordForm />} 
        />
        <Route 
          path="/login"
          element={<LoginForm />}
        />

        <Route
          path="/admin"
          element={<p>Admin</p>}
        />

        <Route
          path="/super-operator"
          element={<p>Super Operador</p>}
        />

        <Route
          path="/admin"
          element={<p>Operador</p>}
        />

        <Route
          path="/admin"
          element={<p>Auditor</p>}
        />
      </Routes>
    );
  }