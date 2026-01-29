import { Link } from "react-router-dom";

export default function UserDashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        User Dashboard
      </h1>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">

        <Link
          to="/registerComplains"
          className="bg-blue-600 text-white p-6 rounded-xl shadow hover:bg-blue-700 transition"
        >
          <h2 className="text-xl font-semibold mb-2">📢 Register Complaint</h2>
          <p className="text-sm opacity-90">
            Report road damage, street light issues, drainage problems, etc.
          </p>
        </Link>

        <Link
          to="/complaint-status"
          className="bg-green-600 text-white p-6 rounded-xl shadow hover:bg-green-700 transition"
        >
          <h2 className="text-xl font-semibold mb-2">📄 Complaint Status</h2>
          <p className="text-sm opacity-90">
            Track the progress of your submitted complaints.
          </p>
        </Link>

      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-sm text-gray-500">Total Complaints</h3>
          <p className="text-3xl font-bold text-gray-800">12</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-sm text-gray-500">Pending</h3>
          <p className="text-3xl font-bold text-yellow-600">5</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-sm text-gray-500">Resolved</h3>
          <p className="text-3xl font-bold text-green-600">7</p>
        </div>

      </div>

      {/* Recent Complaints Table */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Recent Complaints
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-gray-600 border-b">
              <tr>
                <th className="py-2">Complaint ID</th>
                <th>Category</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b">
                <td className="py-2">CMP1021</td>
                <td>Road Damage</td>
                <td className="text-yellow-600 font-medium">Pending</td>
                <td>12-Jan-2026</td>
              </tr>

              <tr className="border-b">
                <td className="py-2">CMP1018</td>
                <td>Street Light</td>
                <td className="text-green-600 font-medium">Resolved</td>
                <td>08-Jan-2026</td>
              </tr>

              <tr>
                <td className="py-2">CMP1012</td>
                <td>Drainage</td>
                <td className="text-green-600 font-medium">Resolved</td>
                <td>02-Jan-2026</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
