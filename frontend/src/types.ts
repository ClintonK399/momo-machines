export interface Machine {
  id: number;
  name: string;
  price: number;
  daily: number;
}

export interface AuthResponse {
  access_token: string;
}

export interface OTPResponse {
  message: string;
  debug_otp: string;
}

export type RequestStatus = "pending" | "approved" | "denied";

export interface EarningsResponse {
  machine: Machine;
  days_active: number;
  daily_earning: number;
  total_earned: number;
  withdrawal_ready_date: string;
}