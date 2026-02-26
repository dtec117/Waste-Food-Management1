import React, { useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  HandHeart,
  ShoppingCart,
  CalendarDays,
  Image as ImageIcon,
  MapPin,
  PhoneCall,
  DollarSign,
  Settings,
  LogOut,
  PlusCircle,
} from "lucide-react";

export default function Dashboard() {
    useEffect(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* ================= SIDEBAR ================= */}
      <aside className="w-64 bg-green-900 text-gray-200 hidden md:flex flex-col">
        <div className="p-6 text-2xl font-bold text-green-200">
          WFM Admin
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <SidebarLink to="/dashboard" icon={<LayoutDashboard size={18} />} label="Dashboard" end />
          <SidebarLink to="/dashboard/add-Vehicle" icon={<Users size={18} />} label="Add Vehicle" />
          <SidebarLink to="/dashboard/food-donations" icon={<HandHeart size={18} />} label="Food Donations" />
          <SidebarLink to="/dashboard/fund-donations" icon={<DollarSign size={18} />} label="Fund Donations" />
          <SidebarLink to="/dashboard/add-food" icon={<PlusCircle size={18} />} label="Add Food" />
          <SidebarLink to="/dashboard/orders" icon={<ShoppingCart size={18} />} label="Food Orders" />
          <SidebarLink to="/dashboard/events" icon={<CalendarDays size={18} />} label="Events" />
          <SidebarLink to="/dashboard/gallery" icon={<ImageIcon size={18} />} label="Gallery" />
          <SidebarLink to="/dashboard/gps" icon={<MapPin size={18} />} label="GPS Tracking" />
          <SidebarLink to="/dashboard/hotline" icon={<PhoneCall size={18} />} label="Hotline" />
          {/* <SidebarLink to="/dashboard/settings" icon={<Settings size={18} />} label="Settings" /> */}
        </nav>

        
      </aside>

      {/* ================= MAIN ================= */}
      <main className="flex-1 p-6">
        {/* Topbar */}
        {/* <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Admin</span>
            <img src="https://i.pravatar.cc/40" alt="Admin" className="rounded-full" />
          </div>
        </div> */}

        {/* 🔥 Child pages render here */}
        <Outlet />
      </main>
    </div>
  );
}

/* ================= COMPONENT ================= */

function SidebarLink({ to, icon, label, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
          isActive ? "bg-green-50 text-black" : "hover:bg-green-200 hover:text-black"
        }`
      }
    >
      {icon}
      <span>{label}</span>
    </NavLink>
  );
}




