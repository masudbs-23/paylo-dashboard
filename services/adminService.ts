

import { API_BASE_URL } from '@/config/api';
export interface User {
    id: number;
    name: string;
    phone: string;
    wallets:{
        id:number;
        balance:number;
    }

}
export interface UsersListResponse {
  successMessage: string;
  Users: User[];
}
export const adminService = { 
    async getUsers(token: string): Promise<UsersListResponse> {
        const response = await fetch(`${API_BASE_URL}/admin/users`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || 'Failed to fetch users');
        }

        return response.json();
    }
    
}
