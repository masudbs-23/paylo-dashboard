import { API_BASE_URL } from '@/config/api';

export interface Notification {
  id: number;
  title: string;
  description: string;
  image_url: string | null;
  created_by: number;
  created_at: string;
  created_by_name: string | null;
  created_by_phone: string;
}

export interface NotificationListResponse {
  successMessage: string;
  notifications: Notification[];
}

export interface CreateNotificationRequest {
  title: string;
  description: string;
  imageUrl?: File;
}

export const notificationService = {
  async getNotifications(token: string): Promise<NotificationListResponse> {
    const response = await fetch(`${API_BASE_URL}/admin/notification/list`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to fetch notifications');
    }

    return response.json();
  },

  async createNotification(token: string, data: CreateNotificationRequest): Promise<any> {
    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('description', data.description);
    if (data.imageUrl) {
      formData.append('imageUrl', data.imageUrl);
    }

    const response = await fetch(`${API_BASE_URL}/admin/notification/create`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to create notification');
    }

    return response.json();
  },
};
