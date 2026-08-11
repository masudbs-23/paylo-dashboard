
import { getUsers } from "@/app/actions/adminActions";
import { getTokenFromCookies } from "@/lib/auth";

export default async function AgentsPage() {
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
    const data = await getUsers(token);
    console.log("data", data);
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Agents Management</h3>
      <div className="text-center py-12 text-gray-500">
        <p>Agents content will be displayed here</p>
      </div>
    </div>
  );
}
