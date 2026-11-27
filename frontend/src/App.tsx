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
      </Routes>
    );
  }