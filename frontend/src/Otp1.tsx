// src/Otp1.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// --- Built-in OTP Box Component ---
const OtpBoxes = ({ value, onChange }: { value: string; onChange: (val: string) => void }) => {
  return (
    <div className="relative flex justify-between gap-3 mb-8">
      {/* Hidden actual input for smooth typing */}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, 4))}
        className="absolute inset-0 opacity-0 cursor-text w-full h-full z-10"
        maxLength={4}
        autoFocus
      />
      {/* Visual boxes */}
      {[0, 1, 2, 3].map((index) => (
        <div
          key={index}
          className={`w-full aspect-square flex items-center justify-center text-3xl font-bold border-2 rounded-2xl transition-colors ${
            value.length === index 
              ? "border-yellow-500 bg-yellow-50/30" 
              : "border-gray-200 bg-gray-50"
          }`}
        >
          {value[index] || ""}
        </div>
      ))}
    </div>
  );
};

export default function Otp1() {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const phone = localStorage.getItem("user_phone") || "97XXXXXX";

  const handleSubmit = () => {
    if (otp !== "1111") return setError("Code incorrect. Utilisez 1111");
    
    setLoading(true);
    setError("");
    
    setTimeout(() => {
      setLoading(false);
      navigate("/otp2");
    }, 1000);
  };

  return (
    <div className="flex-1 flex flex-col px-6 pt-12 pb-8 bg-brand-yellow min-h-screen">
      {/* Brand Header */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-[72px] h-[72px] bg-yellow-500 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
          <svg className="w-10 h-10 text-brand-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        </div>
        <h1 className="text-[26px] font-extrabold tracking-tight text-brand-dark">
          MoMo<span className="text-[#F4A100]">Machines</span>
        </h1>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-[2rem] p-6 shadow-xl w-full flex-1 flex flex-col relative overflow-hidden">
        <button 
          onClick={() => navigate("/login")} 
          className="absolute top-6 left-6 text-gray-500 hover:text-black font-medium flex items-center gap-1 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="text-sm">Back</span>
        </button>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm mb-4 mt-8 text-center font-medium border border-red-100">
            {error}
          </div>
        )}

        <div className="mt-10">
          <h2 className="text-[26px] font-bold mb-2 text-gray-900">Verify your number</h2>
          <p className="text-gray-500 text-[15px] mb-8 leading-relaxed">
            We sent a 4-digit code to <span className="font-semibold text-gray-800">+229 {phone.slice(0,2)} •••{phone.slice(-2)}</span>. Enter it below to continue.
          </p>

          <div className="bg-blue-50 text-blue-700 p-3 rounded-xl text-sm mb-6 text-center border border-blue-200">
            Mode Démo : Entrez <b>1111</b>
          </div>

          <OtpBoxes value={otp} onChange={setOtp} />

          <button 
            onClick={handleSubmit} 
            disabled={loading || otp.length < 4} 
            className="w-full bg-brand-yellow text-brand-dark font-bold text-lg py-4 rounded-2xl shadow-sm disabled:opacity-50 transition-transform active:scale-95"
          >
            {loading ? "Vérification..." : "Verify & Continue"}
          </button>

          <div className="text-center mt-6">
            <p className="text-gray-500 text-sm">Didn't get the code? <button className="text-brand-dark font-bold">Resend code</button></p>
          </div>
        </div>
      </div>
    </div>
  );
}