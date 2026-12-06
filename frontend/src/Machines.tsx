import { useState } from "react";
import { MACHINES, formatXOF } from "./mockData";
import { API_URL, waitForApproval } from "./api";

export default function Machines() {
  const [waiting, setWaiting] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"standard" | "vip">("standard");

  const handleSelect = async (machineId: number) => {
    setWaiting(machineId);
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
        setWaiting(null);
        alert("Demande refusée par l'administrateur.");
      }
    } catch (error) {
      setWaiting(null);
      alert("Erreur de connexion au serveur.");
    }
  };

  const filteredMachines = MACHINES.filter((m) => m.category === activeTab);

  return (
    <div className="flex-1 bg-brand-yellow pt-8 pb-10 min-h-screen relative">
      
      {/* --- POPUP SPINNER OVERLAY FOR MACHINES --- */}
      {waiting && (
        <div className="fixed inset-0 bg-brand-yellow/90 backdrop-blur-md z-50 flex flex-col items-center justify-center p-6">
          <div className="bg-white rounded-3xl p-8 shadow-2xl w-full max-w-sm flex flex-col items-center">
            <div className="w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mb-6"></div>
            <h2 className="text-xl font-bold text-center mb-2">Vérification en cours</h2>
            <p className="text-gray-500 text-center text-sm">L'administrateur valide votre paiement sur Telegram...</p>
          </div>
        </div>
      )}

      <div className="px-6 flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Investissements</h1>
          <p className="text-gray-700 text-sm font-medium">Gagnez des revenus quotidiens</p>
        </div>
        <button onClick={() => { localStorage.clear(); window.location.href = "/login"; }} className="text-sm font-bold text-red-500 bg-white px-4 py-2 rounded-xl shadow-sm">
          Quitter
        </button>
      </div>

      <div className="px-6 mb-6">
        <div className="flex bg-yellow-600/20 p-1 rounded-2xl">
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
          <div key={m.id} className={`rounded-3xl shadow-sm border overflow-hidden flex flex-col ${m.category === "vip" ? "border-yellow-600 bg-brand-dark" : "border-gray-100 bg-white"}`}>
            <div className="relative h-48 w-full bg-gray-200">
              <img src={m.image} alt={m.name} className="w-full h-full object-cover" onError={(e) => { const target = e.target as HTMLImageElement; target.onerror = null; target.src = "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800&auto=format&fit=crop"; }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              {m.badge && <div className={`absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full shadow-lg ${m.category === "vip" ? "bg-yellow-500 text-black" : "bg-brand-yellow text-brand-dark"}`}>{m.badge}</div>}
              <div className="absolute bottom-3 left-3 text-white text-sm font-bold px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm">{formatXOF(m.price)}</div>
            </div>
            <div className="p-5">
              <h3 className={`text-lg font-bold mb-1 ${m.category === "vip" ? "text-white" : "text-gray-900"}`}>{m.name}</h3>
              <div className={`flex justify-between items-center mt-4 pt-4 border-t ${m.category === "vip" ? "border-white/10" : "border-gray-100"}`}>
                <div>
                  <p className={`text-xs font-medium ${m.category === "vip" ? "text-gray-400" : "text-gray-400"}`}>Gains quotidiens</p>
                  <p className={`text-lg font-bold ${m.category === "vip" ? "text-yellow-400" : "text-green-600"}`}>+{formatXOF(m.daily)}</p>
                </div>
                <button onClick={() => handleSelect(m.id)} className={`font-bold px-6 py-3 rounded-xl shadow-md transition-transform active:scale-95 ${m.category === "vip" ? "bg-yellow-500 text-black hover:bg-yellow-400" : "bg-brand-yellow text-brand-dark hover:bg-yellow-400"}`}>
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