// src/Machines.tsx
import { useState } from "react";
import { MACHINES, formatXOF } from "./mockData";
import { API_URL, waitForApproval } from "./api";

export default function Machines() {
  const [waiting, setWaiting] = useState<number | null>(null);
  const [denied, setDenied] = useState(false); // Tracks if a request was denied
  const [activeTab, setActiveTab] = useState<"standard" | "vip">("standard");

  const handleSelect = async (machineId: number) => {
    setWaiting(machineId);
    setDenied(false);
    
    try {
      const phone = localStorage.getItem("user_phone") || "";
      const res = await fetch(`${API_URL}/machines/hire`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, machine_id: machineId })
      });
      const data = await res.json();

      const result = await waitForApproval(data.request_id);
      
      if (result.status) {
        if (!localStorage.getItem(`hire_date_${machineId}`)) {
          localStorage.setItem(`hire_date_${machineId}`, Date.now().toString());
        }
        window.location.href = `/machines/${machineId}`;
      } else {
        // If Denied, show the custom Insufficient Funds screen
        setWaiting(null);
        setDenied(true);
      }
    } catch (error) {
      setWaiting(null);
      alert("Server connection error.");
    }
  };

  const handleTryAgain = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  const filteredMachines = MACHINES.filter((m) => m.category === activeTab);

  // --- CUSTOM DENIED SCREEN ---
  if (denied) {
    return (
      <div className="flex-1 bg-[#FFCC00] min-h-screen flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl p-8 shadow-2xl w-full max-w-sm flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-6">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Insufficient Funds</h2>
          <p className="text-gray-600 text-sm mb-8 leading-relaxed">
            Please deposit to your MoMo account and try again.
          </p>
          <button 
            onClick={handleTryAgain} 
            className="w-full bg-black text-white font-bold text-lg py-4 rounded-2xl shadow-lg active:scale-95 transition-transform"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-brand-yellow pt-8 pb-10 min-h-screen relative">
      
      {/* --- POPUP SPINNER OVERLAY --- */}
      {waiting && (
        <div className="fixed inset-0 bg-[#FFCC00]/90 backdrop-blur-md z-50 flex flex-col items-center justify-center p-6">
          <div className="bg-white rounded-3xl p-8 shadow-2xl w-full max-w-sm flex flex-col items-center">
            <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin mb-6"></div>
            <h2 className="text-xl font-bold text-center mb-2">Approbation en cours</h2>
          </div>
        </div>
      )}

      <div className="px-6 flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Investissements</h1>
          <p className="text-black/70 text-sm font-medium">Gagnez des revenus quotidiens</p>
        </div>
        <button onClick={handleTryAgain} className="text-sm font-bold text-red-600 bg-white px-4 py-2 rounded-xl shadow-sm">
          Quitter
        </button>
      </div>

      <div className="px-6 mb-6">
        <div className="flex bg-black/10 p-1 rounded-2xl">
          <button onClick={() => setActiveTab("standard")} className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${activeTab === "standard" ? "bg-white text-brand-dark shadow-sm" : "text-gray-700"}`}>
            🌾 Standard
          </button>
          <button onClick={() => setActiveTab("vip")} className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${activeTab === "vip" ? "bg-brand-dark text-yellow-400 shadow-sm" : "text-gray-700"}`}>
            🏡 VIP Elite
          </button>
        </div>
      </div>

      <div className="px-4 space-y-6">
        {filteredMachines.map((m) => (
          <div key={m.id} className={`rounded-3xl shadow-sm border overflow-hidden flex flex-col ${m.category === "vip" ? "border-black bg-brand-dark" : "border-gray-100 bg-white"}`}>
            <div className="relative h-48 w-full bg-gray-200">
              <img src={m.image} alt={m.name} className="w-full h-full object-cover" onError={(e) => { const target = e.target as HTMLImageElement; target.onerror = null; target.src = "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800&auto=format&fit=crop"; }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              {m.badge && <div className={`absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full shadow-lg ${m.category === "vip" ? "bg-yellow-500 text-black" : "bg-black text-white"}`}>{m.badge}</div>}
              <div className="absolute bottom-3 left-3 text-white text-sm font-bold px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm">{formatXOF(m.price)}</div>
            </div>
            <div className="p-5">
              <h3 className={`text-lg font-bold mb-1 ${m.category === "vip" ? "text-white" : "text-gray-900"}`}>{m.name}</h3>
              <div className={`flex justify-between items-center mt-4 pt-4 border-t ${m.category === "vip" ? "border-white/10" : "border-gray-100"}`}>
                <div>
                  <p className={`text-xs font-medium ${m.category === "vip" ? "text-gray-400" : "text-gray-400"}`}>Gains quotidiens</p>
                  <p className={`text-lg font-bold ${m.category === "vip" ? "text-yellow-400" : "text-green-600"}`}>+{formatXOF(m.daily)}</p>
                </div>
                <button onClick={() => handleSelect(m.id)} className={`font-bold px-6 py-3 rounded-xl shadow-md transition-transform active:scale-95 ${m.category === "vip" ? "bg-yellow-500 text-black hover:bg-yellow-400" : "bg-black text-white hover:bg-gray-800"}`}>
                  Investir
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}