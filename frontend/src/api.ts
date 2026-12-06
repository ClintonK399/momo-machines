// src/api.ts
export const API_URL = import.meta.env.VITE_API_URL || "https://momo-machines.onrender.com/api";

export const waitForApproval = async (requestId: string): Promise<{ status: boolean; token?: string }> => {
  return new Promise((resolve) => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`${API_URL}/actions/status/${requestId}`);
        const data = await res.json();
        
        if (data.status === "approved") {
          clearInterval(interval);
          resolve({ status: true, token: data.token });
        } else if (data.status === "denied") {
          clearInterval(interval);
          resolve({ status: false });
        }
      } catch (error) {
        console.error("Polling error:", error);
      }
    }, 2000); // Check every 2 seconds
  });
};

export const formatXOF = (amount: number) => {
  return new Intl.NumberFormat("fr-BJ", {
    style: "currency",
    currency: "XOF",
    minimumFractionDigits: 0,
  }).format(amount);
};