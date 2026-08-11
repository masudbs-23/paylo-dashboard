import { getNotifications } from '../../actions/notificationActions';
import { NotificationTable } from './NotificationTable';
import { getTokenFromCookies } from '@/lib/auth';

export default async function NotificationsPage() {
  const token = await getTokenFromCookies();

  if (!token) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center py-12 text-gray-500">
          <p>Please login to view notifications</p>
        </div>
      </div>
    );
  }

  const data = await getNotifications(token);

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Notifications</h3>
      <NotificationTable notifications={data?.notifications || []} />
    </div>
  );
}
