// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import Otp1 from "./Otp1";
import Otp2 from "./Otp2";
import Machines from "./Machines";
import MachineDetail from "./MachineDetail";

export default function App() {
  const isAuthenticated = localStorage.getItem("token") !== null;

  return (
    <BrowserRouter>
      <div className="max-w-md mx-auto min-h-screen bg-brand-yellow flex flex-col shadow-2xl relative overflow-hidden">
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/otp1" element={<Otp1 />} />
          <Route path="/otp2" element={<Otp2 />} />

          {/* Protected Routes */}
          <Route 
            path="/machines" 
            element={isAuthenticated ? <Machines /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/machines/:id" 
            element={isAuthenticated ? <MachineDetail /> : <Navigate to="/login" replace />} 
          />
          
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}