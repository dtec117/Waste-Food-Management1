import React from "react";
import {
  Car,
  Bike,
  Users,
  CalendarCheck,
  DollarSign,
} from "lucide-react";

export default function DashboardOverview() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        Dashboard Overview
      </h1>

      {/* ================= STATS CARDS ================= */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

        <StatCard
          title="Total Cars"
          value="120"
          icon={<Car size={28} />}
          color="bg-blue-500"
        />

        <StatCard
          title="Total Bikes"
          value="85"
          icon={<Bike size={28} />}
          color="bg-purple-500"
        />

        <StatCard
          title="Total Users"
          value="450"
          icon={<Users size={28} />}
          color="bg-green-500"
        />

        <StatCard
          title="Total Bookings"
          value="230"
          icon={<CalendarCheck size={28} />}
          color="bg-orange-500"
        />

      </div>

      {/* ================= REVENUE SECTION ================= */}
      <div className="grid lg:grid-cols-3 gap-6 mb-10">

        {/* Revenue Card */}
        <div className="bg-white rounded-xl shadow p-6 col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-700">
              Monthly Revenue
            </h2>
            <DollarSign className="text-emerald-600" />
          </div>

          <p className="text-4xl font-bold text-emerald-600 mb-2">
            ৳ 12,50,000
          </p>

          <p className="text-sm text-gray-500">
            +15% increase from last month
          </p>
        </div>

        {/* Quick Info */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4">
            Quick Info
          </h2>

          <ul className="space-y-3 text-gray-600 text-sm">
            <li>✔ 12 Pending Bookings</li>
            <li>✔ 5 New Vehicle Listings</li>
            <li>✔ 8 Service Requests Today</li>
            <li>✔ 3 New Users Registered</li>
          </ul>
        </div>

      </div>

      {/* ================= RECENT BOOKINGS TABLE ================= */}
      <div className="bg-white rounded-xl shadow p-6 overflow-x-auto">
        <h2 className="text-xl font-semibold mb-6 text-gray-700">
          Recent Bookings
        </h2>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b text-gray-600 text-sm">
              <th className="py-3">Customer</th>
              <th>Vehicle</th>
              <th>Service</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody className="text-sm text-gray-700">
            <tr className="border-b hover:bg-gray-50">
              <td className="py-3">Rahim Ahmed</td>
              <td>Toyota Corolla</td>
              <td>Oil Change</td>
              <td>14 Feb 2026</td>
              <td>
                <span className="px-3 py-1 text-xs bg-green-100 text-green-600 rounded-full">
                  Completed
                </span>
              </td>
            </tr>

            <tr className="border-b hover:bg-gray-50">
              <td className="py-3">Karim Hasan</td>
              <td>Yamaha R15</td>
              <td>Engine Check</td>
              <td>13 Feb 2026</td>
              <td>
                <span className="px-3 py-1 text-xs bg-yellow-100 text-yellow-600 rounded-full">
                  Pending
                </span>
              </td>
            </tr>

            <tr className="hover:bg-gray-50">
              <td className="py-3">Sadia Khan</td>
              <td>Honda Civic</td>
              <td>Brake Service</td>
              <td>12 Feb 2026</td>
              <td>
                <span className="px-3 py-1 text-xs bg-blue-100 text-blue-600 rounded-full">
                  In Progress
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
}


/* ================= REUSABLE STAT CARD ================= */

function StatCard({ title, value, icon, color }) {
  return (
    <div className="bg-white rounded-xl shadow p-6 flex items-center justify-between hover:shadow-lg transition">
      
      <div>
        <p className="text-gray-500 text-sm mb-1">{title}</p>
        <h2 className="text-2xl font-bold text-gray-800">
          {value}
        </h2>
      </div>

      <div className={`${color} text-white p-4 rounded-full`}>
        {icon}
      </div>

    </div>
  );
}
