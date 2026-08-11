"use server";

import {adminService} from '@/services/adminService';

export async function getUsers(token: string) {
  try {
    const data = await adminService.getUsers(token);
    return data;
  } catch (error) {
    console.error('Error fetching users:', error);
    return null;
  }
}