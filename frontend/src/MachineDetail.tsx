// src/MachineDetail.tsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MACHINES, formatXOF } from "./mockData";

export default function MachineDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const machine = MACHINES.find((m) => m.id === Number(id)) || MACHINES[0];
  const isVIP = machine.category === "vip";

  const [daysActive, setDaysActive] = useState(0);
  const [withdrawalState, setWithdrawalState] = useState<"idle" | "processing" | "success">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // Calculate days active on load
  useEffect(() => {
    const savedDate = localStorage.getItem(`hire_date_${machine.id}`);
    if (savedDate) {
      const diffTime = Math.max(0, Date.now() - Number(savedDate));
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      setDaysActive(diffDays);
    }
  }, [machine.id]);

  // THE MATH: Daily Earnings * Number of Days
  const totalEarned = machine.daily * daysActive;
  
  const daysRemaining = Math.max(0, 7 - daysActive);
  const canWithdraw = daysActive >= 7 && totalEarned > 0;
  const progressPercentage = Math.min((daysActive / 7) * 100, 100);

  const nextWithdrawalDate = new Date(Date.now() + daysRemaining * 24 * 60 * 60 * 1000).toLocaleDateString("fr-BJ");

  const handleWithdraw = () => {
    if (!canWithdraw) {
      setErrorMsg(`Veuillez patienter. Vos fonds seront débloqués dans ${daysRemaining} jours.`);
      setTimeout(() => setErrorMsg(""), 4000);
      return;
    }
    
    setWithdrawalState("processing");
    setTimeout(() => {
      setWithdrawalState("success");
    }, 3000);
  };

  // Helper to fast-forward time for testing
  const simulateTimeTravel = () => {
    const eightDaysAgo = Date.now() - (8 * 24 * 60 * 60 * 1000);
    localStorage.setItem(`hire_date_${machine.id}`, eightDaysAgo.toString());
    setDaysActive(8);
  };

  return (
    <div className={`flex-1 pb-10 ${isVIP ? "bg-brand-dark" : "bg-gray-50"}`}>
      {/* Hero Image */}
      <div className="relative h-64 w-full">
        <img src={machine.image} alt={machine.name} className="w-full h-full object-cover" />
        <div className={`absolute inset-0 bg-gradient-to-t ${isVIP ? "from-brand-dark" : "from-gray-50"} via-transparent to-black/30`}></div>
        <button onClick={() => navigate("/machines")} className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg text-gray-800 hover:bg-white transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        </button>
      </div>

      <div className="px-6 -mt-8 relative z-10 flex justify-between items-end">
        <div>
          <h1 className={`text-2xl font-bold mb-1 ${isVIP ? "text-white" : "text-gray-900"}`}>{machine.name}</h1>
          <p className={`font-bold text-lg ${isVIP ? "text-yellow-400" : "text-green-600"}`}>{formatXOF(machine.daily)} / jour</p>
        </div>
        {isVIP && <span className="bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg mb-1">VIP ELITE</span>}
      </div>

      <div className="px-4 mt-6 space-y-4">
        {/* Earnings Card */}
        <div className={`p-6 rounded-3xl shadow-lg relative overflow-hidden ${isVIP ? "bg-white/10 border border-white/20" : "bg-brand-dark text-white"}`}>
          <div className="absolute right-0 top-0 opacity-10">
            <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
          </div>
          
          <p className="text-gray-400 text-sm mb-1">Total Accumulé</p>
          <h2 className="text-4xl font-bold mb-2 text-yellow-400">{formatXOF(totalEarned)}</h2>
          
          {/* THE EXPLICIT MATH */}
          <div className="bg-black/20 p-3 rounded-xl mb-4 text-center">
            <p className="text-xs text-gray-300 font-mono">
              {formatXOF(machine.daily)} / jour × {daysActive} jours
            </p>
          </div>

          {/* 7-DAY PROGRESS BAR */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-gray-400">
              <span>Progression (7 jours)</span>
              <span>{daysActive} / 7</span>
            </div>
            <div className="w-full bg-black/30 rounded-full h-3">
              <div 
                className={`h-3 rounded-full transition-all duration-1000 ${canWithdraw ? "bg-green-500" : "bg-yellow-400"}`} 
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-sm mt-2">
              <div>
                <p className="text-gray-400 text-xs">Statut</p>
                <p className={`font-bold ${canWithdraw ? "text-green-400" : "text-white"}`}>
                  {canWithdraw ? "Débloqué" : `Dans ${daysRemaining} jours`}
                </p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-xs">Date de retrait</p>
                <p className="font-bold text-white">{canWithdraw ? "Maintenant" : nextWithdrawalDate}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 7-Day Lock Banner */}
        {!canWithdraw && (
          <div className="bg-orange-50 border border-orange-200 p-4 rounded-2xl flex gap-3 text-orange-700">
            <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            <div>
              <p className="font-bold text-sm">Fonds en accumulation</p>
              <p className="text-xs mt-1">Vos gains quotidiens s'ajoutent chaque jour. Le retrait sera débloqué le <b>{nextWithdrawalDate}</b>.</p>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="bg-red-500 text-white p-3 rounded-xl text-sm font-bold text-center animate-bounce">
            {errorMsg}
          </div>
        )}

        {/* Action Button */}
        <button 
          onClick={handleWithdraw}
          disabled={withdrawalState !== "idle"}
          className={`w-full font-bold text-lg py-4 rounded-2xl shadow-md mt-4 transition-all ${
            withdrawalState === "processing" ? "bg-gray-400 text-white cursor-wait" :
            withdrawalState === "success" ? "bg-green-500 text-white" :
            canWithdraw 
              ? (isVIP ? "bg-yellow-500 text-black" : "bg-brand-yellow text-brand-dark") 
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          {withdrawalState === "processing" ? "Traitement en cours..." :
           withdrawalState === "success" ? "✅ Retrait Approuvé" :
           canWithdraw ? "Demander un retrait" : `En attente (${daysRemaining} jours)`}
        </button>

        {/* DEV TOOL: Simulate Time Passing */}
        <div className="pt-8 text-center">
          <button onClick={simulateTimeTravel} className="text-xs text-gray-400 underline hover:text-gray-600">
            [Mode Test] Simuler 8 jours écoulés
          </button>
        </div>
      </div>
    </div>
  );
}