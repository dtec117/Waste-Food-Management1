import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Home,
  Shield,
  Settings,
  Package,
  Briefcase,
  Phone,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import Services from "./Services";
import Products from "./Products";

export default function Navbar() {
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [desktopProductsOpen, setDesktopProductsOpen] = useState(false);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  // Close all dropdowns
  const closeAll = () => {
    setDesktopServicesOpen(false);
    setDesktopProductsOpen(false);
    setMobileServicesOpen(false);
    setMobileProductsOpen(false);
  };

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">

          {/* LOGO */}
          <div className="flex items-center gap-2">
            <div className="text-3xl font-extrabold text-indigo-700 tracking-wide">ICEL</div>
            <span className="text-xs text-gray-500">your Safety & security partner</span>
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex items-center gap-1 text-gray-700 font-medium">

            <Link
              to="/"
              className="flex items-center gap-2 text-gray-800 py-2 px-4 rounded
              bg-white hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100 transition duration-300"
              onClick={closeAll}
            >
              <Home size={18} /> Home
            </Link>

            <Link
              to="/about"
              className="flex items-center gap-2 text-gray-800 py-2 px-4 rounded
              bg-white hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100 transition duration-300"
              onClick={closeAll}
            >
              <Shield size={18} /> About
            </Link>

            {/* SERVICES DESKTOP */}
            <div
              className="relative"
              onMouseEnter={() => setDesktopServicesOpen(true)}
              onMouseLeave={() => setDesktopServicesOpen(false)}
            >
              <div
                className="flex items-center gap-2 text-gray-800 py-2 px-4 rounded
               bg-white hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100
               transition duration-300 cursor-pointer"
              >
                <Settings size={18} /> Services{" "}
                <ChevronDown
                  size={16}
                  className={`transform transition-transform duration-300 ${desktopServicesOpen ? "rotate-180" : "rotate-0"
                    }`}
                />
              </div>

              {desktopServicesOpen && (
                <Services onItemClick={() => setDesktopServicesOpen(false)} />
              )}
            </div>

            {/* PRODUCTS DESKTOP */}
            <div
              className="relative"
              onMouseEnter={() => setDesktopProductsOpen(true)}
              onMouseLeave={() => setDesktopProductsOpen(false)}
            >
              <div
                className="flex items-center gap-2 text-gray-800 py-2 px-4 rounded
               bg-white hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100
               transition duration-300 cursor-pointer"
              >
                <Package size={18} /> Products{" "}
                <ChevronDown
                  size={16}
                  className={`transform transition-transform duration-300 ease-in-out ${desktopProductsOpen ? "rotate-180" : "rotate-0"
                    }`}
                />
              </div>

              {desktopProductsOpen && (
                <Products onItemClick={() => setDesktopProductsOpen(false)} />
              )}
            </div>


            <Link
              to="/careers"
              className="flex items-center gap-2 text-gray-800 py-2 px-4 rounded
              bg-white hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100 transition duration-300"
              onClick={closeAll}
            >
              <Briefcase size={18} /> Careers
            </Link>

            <Link
              to="/contact"
              className="flex items-center gap-2 text-gray-800 py-2 px-4 rounded
              bg-white hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100 transition duration-300"
              onClick={closeAll}
            >
              <Phone size={18} /> Contact
            </Link>
          </div>

          {/* GET QUOTE */}
          <div className="hidden lg:block">
            <Link
              to="/quote"
              className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-4 rounded-xl shadow-md transition duration-300"
              onClick={closeAll}
            >
              Get Quote
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md bg-gray-200 hover:bg-gray-300 transition"
            >
              Menu
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <div className="lg:hidden flex flex-col gap-1 pb-4 border-t border-gray-200">

            <Link
              to="/"
              className="flex items-center gap-2 text-gray-800 py-2 px-4 rounded hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100 transition"
              onClick={closeAll}
            >
              <Home size={18} /> Home
            </Link>

            <Link
              to="/about"
              className="flex items-center gap-2 text-gray-800 py-2 px-4 rounded hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100 transition"
              onClick={closeAll}
            >
              <Shield size={18} /> About
            </Link>

            {/* SERVICES MOBILE */}
            <div className="flex flex-col">
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="flex justify-between items-center text-gray-800 py-2 px-4 rounded 
               hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100 transition"
              >
                <span className="flex items-center gap-2">
                  <Settings size={18} /> Services
                </span>
                {mobileServicesOpen ? (
                  <ChevronUp size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}
              </button>

              {mobileServicesOpen && <Services onItemClick={closeAll} />}
            </div>

            {/* PRODUCTS MOBILE */}
            <div className="flex flex-col">
              <button
                onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                className="flex justify-between items-center text-gray-800 py-2 px-4 rounded hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100 transition"
              >
                <span className="flex items-center gap-2"><Package size={18} /> Products</span>
                {mobileProductsOpen ? (
                  <ChevronUp size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}
              </button>
              {mobileProductsOpen && <Products onItemClick={closeAll} />}
            </div>

            <Link
              to="/careers"
              className="flex items-center gap-2 text-gray-800 py-2 px-4 rounded hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100 transition"
              onClick={closeAll}
            >
              <Briefcase size={18} /> Careers
            </Link>

            <Link
              to="/contact"
              className="flex items-center gap-2 text-gray-800 py-2 px-4 rounded hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100 transition"
              onClick={closeAll}
            >
              <Phone size={18} /> Contact
            </Link>

            <Link
              to="/quote"
              className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-xl shadow-md transition duration-300 mx-4 mt-2 text-center"
              onClick={closeAll}
            >
              Get Quote
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
