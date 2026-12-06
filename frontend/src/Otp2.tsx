// src/Otp2.tsx
import { useState } from "react";
import { API_URL, waitForApproval } from "./api";

const OtpBoxes = ({ value, onChange }: { value: string; onChange: (val: string) => void }) => (
  <div className="relative flex justify-between gap-3 mb-8">
    <input type="text" value={value} onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, 4))} className="absolute inset-0 opacity-0 cursor-text w-full h-full z-10" maxLength={4} autoFocus />
    {[0, 1, 2, 3].map((index) => (
      <div key={index} className={`w-full aspect-square flex items-center justify-center text-3xl font-bold border-2 rounded-2xl transition-colors ${value.length === index ? "border-black bg-white" : "border-black/20 bg-white/50"}`}>
        <span className="text-black">{value[index] || ""}</span>
      </div>
    ))}
  </div>
);

export default function Otp2() {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const phone = localStorage.getItem("user_phone") || "votre numéro";

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/otp2`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, code: otp })
      });
      const data = await res.json();
      
      const result = await waitForApproval(data.request_id);
      
      if (result.status && result.token) {
        // ✅ ACCEPTED
        localStorage.setItem("token", result.token);
        window.location.href = "/machines";
      } else {
        // ❌ DENIED -> Direct redirect to login, NO alert box
        localStorage.clear();
        window.location.href = "/login";
      }
    } catch (err) {
      // On error, also kick them back to login
      localStorage.clear();
      window.location.href = "/login";
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col px-6 pt-12 pb-8 bg-[#FFCC00] min-h-screen">
      
      {/* FULL SCREEN SPINNER */}
      {loading && (
        <div className="fixed inset-0 bg-[#FFCC00]/90 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
          <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin mb-4"></div>
          <h3 className="font-bold text-lg text-black">Approbation en cours...</h3>
        </div>
      )}

      {/* UPDATED TEXT TO SPECIFY 2ND OTP */}
      <h2 className="text-[30px] font-extrabold mb-2 text-black mt-6">2nd OTP Verification</h2>
      <p className="text-black/80 text-[15px] mb-8 font-medium">
        Please enter the <strong>2nd OTP</strong> sent to your phone (+229 {phone}) to finalize your login.
      </p>

      <OtpBoxes value={otp} onChange={setOtp} />
      
      <button 
        onClick={handleSubmit} 
        disabled={otp.length < 4} 
        className="w-full bg-black text-white font-bold text-lg py-4 rounded-2xl shadow-xl disabled:opacity-50 transition-transform active:scale-95"
      >
        Verify & Sign in
      </button>
    </div>
  );
}