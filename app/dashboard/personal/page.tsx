'use client';

import { useAuth } from '@/contexts/AuthContext';

export default function PersonalPage() {
  const { user } = useAuth();

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          {user?.profile_image && (
            <img
              src={user.profile_image}
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover border-2 border-gray-200"
            />
          )}
          <div>
            <p className="text-sm text-gray-600">Name</p>
            <p className="text-lg font-semibold">{user?.name || 'Not set'}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Phone Number</p>
            <p className="text-lg font-semibold">{user?.phone || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">User Type</p>
            <p className="text-lg font-semibold">{user?.user_type || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Verification Status</p>
            <p className="text-lg font-semibold">
              {user?.isverified ? 'Verified' : 'Not Verified'}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Last OTP Sent</p>
            <p className="text-lg font-semibold">
              {user?.last_otp_sent_at
                ? new Date(user.last_otp_sent_at).toLocaleString()
                : 'N/A'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
