// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import Otp1 from "./Otp1";
import Otp2 from "./Otp2";
import Machines from "./Machines";
import MachineDetail from "./MachineDetail";

export default function App() {
  return (
    <BrowserRouter>
      <div className="max-w-md mx-auto min-h-screen bg-brand-yellow flex flex-col shadow-2xl relative overflow-hidden">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/otp1" element={<Otp1 />} />
          <Route path="/otp2" element={<Otp2 />} />
          
          <Route 
            path="/machines" 
            element={
              localStorage.getItem("mock_session") === "true" 
                ? <Machines /> 
                : <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/machines/:id" 
            element={
              localStorage.getItem("mock_session") === "true" 
                ? <MachineDetail /> 
                : <Navigate to="/login" replace />
            } 
          />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}