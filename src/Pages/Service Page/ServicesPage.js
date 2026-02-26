import React from "react";
import {
  HandHeart,
  ShoppingCart,
  CalendarDays,
  MapPin,
  DollarSign,
  PhoneCall,
} from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-600 to-emerald-500 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-lg opacity-90">
            Connecting surplus food with people in need through smart, reliable, and transparent services.
          </p>
        </div>
      </header>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            <ServiceCard
              icon={<HandHeart />}
              title="Food Donation"
              desc="Donate surplus food from restaurants, events, or homes. Our team ensures safe collection and distribution to verified NGOs and communities."
              points={["Quick donor registration", "Pickup scheduling", "Donation confirmation"]}
            />
            <ServiceCard
              icon={<ShoppingCart />}
              title="Food Corner"
              desc="Order affordable meals from nearby food corners. Delivery charge is calculated based on distance using GPS tracking."
              points={["Add to cart", "Live location check", "Secure payment"]}
            />
            <ServiceCard
              icon={<CalendarDays />}
              title="Events & Fest"
              desc="Participate in food drives, charity events, and festivals. Register online and get event updates instantly."
              points={["Event banners", "Online registration", "Time & location details"]}
            />
            <ServiceCard
              icon={<DollarSign />}
              title="Fund Donation"
              desc="Support food distribution programs by donating funds securely. Every donation is tracked transparently."
              points={["Purpose-based donation", "Instant confirmation", "Donation history"]}
            />
            <ServiceCard
              icon={<MapPin />}
              title="GPS Tracking"
              desc="Track food pickup and delivery locations in real-time to ensure fast and efficient distribution."
              points={["Live map", "Distance calculation", "Optimized routing"]}
            />
            <ServiceCard
              icon={<PhoneCall />}
              title="24/7 Hotline Support"
              desc="Our hotline is always open for emergency food requests, donor coordination, and support queries."
              points={["Emergency response", "Donor assistance", "Volunteer coordination"]}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-emerald-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Be a Part of the Change</h2>
          <p className="mb-8 opacity-90">
            Whether you donate food, funds, or time — your contribution helps reduce waste and feed lives.
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-white text-emerald-600 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">
              Donate Food
            </button>
            <button className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-emerald-600 transition">
              Donate Fund
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-lg font-semibold mb-2">Waste Food Management</h4>
            <p className="text-sm">Saving food, serving humanity, and building sustainable communities.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Quick Links</h4>
            <ul className="text-sm space-y-2">
              <li>Home</li>
              <li>About Us</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Hotline</h4>
            <p className="text-sm">Available 24/7</p>
            <p className="text-green-400 font-bold">999</p>
          </div>
        </div>
        <p className="text-center text-xs mt-6">© 2026 Waste Food Management. All rights reserved.</p>
      </footer>
    </div>
  );
}

function ServiceCard({ icon, title, desc, points }) {
  return (
    <div className="bg-white rounded-3xl p-8 shadow hover:shadow-xl transition">
      <div className="text-emerald-600 mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-sm text-gray-600 mb-4">{desc}</p>
      <ul className="text-sm text-gray-500 space-y-1">
        {points.map((p, i) => (
          <li key={i}>• {p}</li>
        ))}
      </ul>
    </div>
  );
}
