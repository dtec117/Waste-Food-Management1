import React from "react";
import { Facebook, Twitter, Linkedin, Instagram, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300 pt-16 pb-8 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-indigo-400 mb-4">ICEL</h2>
          <p className="text-sm mb-4">
            Your trusted partner for comprehensive fire safety and security
            solutions in Bangladesh. We provide installation, maintenance,
            and inspection services.
          </p>

          <div className="flex gap-4">
            <Facebook size={18} className="hover:text-white cursor-pointer" />
            <Twitter size={18} className="hover:text-white cursor-pointer" />
            <Linkedin size={18} className="hover:text-white cursor-pointer" />
            <Instagram size={18} className="hover:text-white cursor-pointer" />
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-4">Our Services</h3>
          <ul className="space-y-2 text-sm">
            <li>Fire Suppression Systems</li>
            <li>Fire Alarm Systems</li>
            <li>Fire Safety Equipment</li>
            <li>Annual Maintenance Contract</li>
            <li>Fire Extinguisher Supply</li>
          </ul>
        </div>

        {/* Products */}
        <div>
          <h3 className="text-white font-semibold mb-4">Products</h3>
          <ul className="space-y-2 text-sm">
            <li>FM-200 System</li>
            <li>Fire Sprinkler System</li>
            <li>Smoke Detectors</li>
            <li>Fire Rated Doors</li>
            <li>Emergency Exit Lights</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Us</h3>

          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>Dhaka, Bangladesh</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={16} />
              <span>+880 2 8811234</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={16} />
              <span>info@icelbd.com</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-indigo-800 mt-12 pt-6 text-sm text-center text-gray-400">
        © 2025 ICEL Bangladesh. All rights reserved.
        <div className="mt-2 space-x-4">
          <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer">Terms of Service</span>
          <span className="hover:text-white cursor-pointer">Sitemap</span>
        </div>
      </div>
    </footer>
  );
}
