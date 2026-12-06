// src/Login.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [phone, setPhone] = useState("");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLoginSubmit = () => {
    if (phone.length < 8) return setError("Veuillez entrer un numéro de téléphone valide");
    if (pin.length !== 5) return setError("Veuillez entrer votre code PIN à 5 chiffres");
    
    setLoading(true);
    setError("");
    
    setTimeout(() => {
      setLoading(false);
      // Save phone for the OTP pages to display
      localStorage.setItem("user_phone", phone);
      navigate("/otp1");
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
        <p className="text-gray-700 text-sm mt-1 font-medium">Instant mobile money machines</p>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-[2rem] p-6 shadow-xl w-full flex-1 flex flex-col relative overflow-hidden">
        
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm mb-4 mt-2 text-center font-medium border border-red-100">
            {error}
          </div>
        )}

        <div className="mt-2">
          <h2 className="text-[28px] font-bold mb-2 text-gray-900">Welcome back</h2>
          <p className="text-gray-500 text-[15px] mb-8 leading-relaxed">
            Sign in with your mobile money number to access instant machines.
          </p>

          {/* Phone Input */}
          <label className="block text-[15px] font-semibold text-gray-800 mb-2">Phone number</label>
          <div className="flex items-center border-2 border-gray-800 rounded-2xl p-4 focus-within:border-yellow-500 transition-colors bg-white mb-4">
            <span className="text-xl mr-2">🇧🇯</span>
            <span className="font-semibold text-gray-800 mr-3">+229</span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              placeholder="97 12 34 56"
              className="flex-1 bg-transparent outline-none text-lg font-medium tracking-wide placeholder:text-gray-300"
            />
          </div>
          <p className="text-xs text-gray-500 mb-6">Benin MTN money number</p>

          {/* PIN Input */}
          <label className="block text-[15px] font-semibold text-gray-800 mb-2">Enter 5-digit MOMO PIN</label>
          <div className="flex items-center border-2 border-gray-800 rounded-2xl p-4 focus-within:border-yellow-500 transition-colors bg-white">
            <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <input
              type={showPin ? "text" : "password"}
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 5))}
              placeholder="•••••"
              className="flex-1 bg-transparent outline-none text-lg font-medium tracking-[0.2em] placeholder:tracking-normal"
              maxLength={5}
            />
            <button onClick={() => setShowPin(!showPin)} className="text-gray-400 hover:text-gray-600">
              {showPin ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
              )}
            </button>
          </div>

          <button 
            onClick={handleLoginSubmit} 
            disabled={loading} 
            className="w-full mt-8 bg-brand-yellow text-brand-dark font-bold text-lg py-4 rounded-2xl shadow-sm disabled:opacity-50 transition-transform active:scale-95"
          >
            {loading ? "Vérification..." : "Continue"}
          </button>

          <div className="mt-auto pt-8 flex items-center justify-center gap-2 text-gray-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            <span className="text-xs font-medium">Your details are encrypted and secure</span>
          </div>
        </div>
      </div>

      <div className="text-center mt-6">
        <p className="text-gray-700 text-xs">
          By continuing you agree to our <span className="font-semibold underline">Terms</span> and <span className="font-semibold underline">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
}