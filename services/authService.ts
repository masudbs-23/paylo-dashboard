import { API_BASE_URL } from '@/config/api';

interface LoginRequest {
  phone: string;
  pin: string;
}

interface LoginResponse {
  successMessage: string;
  token: string;
  user: {
    id: number;
    phone: string;
    pin: string;
    name: string | null;
    profile_image: string;
    user_type: string;
    otp: string | null;
    isverified: boolean;
    last_otp_sent_at: string;
    fcm_token: string | null;
  };
  wallet: {
    id: number;
    user_id: number;
    balance: string;
    created_at: string;
    status: string;
  };
}

export const authService = {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Login failed');
    }

    return response.json();
  },
};
