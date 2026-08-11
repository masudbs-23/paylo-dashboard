'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const { user, wallet } = useAuth();
  const router = useRouter();

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Welcome, {user?.name || 'Admin'}!</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Wallet Balance</p>
            <p className="text-2xl font-bold text-blue-600">
              {wallet?.balance ? `${wallet.balance} BDT` : 'N/A'}
            </p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">User Type</p>
            <p className="text-2xl font-bold text-green-600">{user?.user_type || 'N/A'}</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Phone Number</p>
            <p className="text-lg font-semibold text-purple-600">{user?.phone || 'N/A'}</p>
          </div>
          <div className="bg-orange-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Account Status</p>
            <p className="text-lg font-semibold text-orange-600">
              {user?.isverified ? 'Verified' : 'Not Verified'}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => router.push('/dashboard/merchants')}
            className="p-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            View Merchants
          </button>
          <button
            onClick={() => router.push('/dashboard/agents')}
            className="p-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            View Agents
          </button>
          <button
            onClick={() => router.push('/dashboard/personal')}
            className="p-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Personal Info
          </button>
          <button
            onClick={() => router.push('/dashboard/notifications')}
            className="p-4 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
          >
            Notifications
          </button>
        </div>
      </div>
    </div>
  );
}
