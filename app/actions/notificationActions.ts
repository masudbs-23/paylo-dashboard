'use server';

import {notificationService} from '@/services/notificationService';

export async function getNotifications(token: string) {
  try {
    const data = await notificationService.getNotifications(token);
    return data;
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return null;
  }
}

export async function createNotification(token: string, data: {title: string; description: string; imageUrl?: File}) {
  try {
    const result = await notificationService.createNotification(token, data);
    return result;
  } catch (error) {
    console.error('Error creating notification:', error);
    throw error;
  }
}
