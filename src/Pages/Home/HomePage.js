import React from "react";
import {
  MapPin,
  PhoneCall,
  HeartHandshake,
  ShoppingCart,
  Users,
  Leaf,
} from "lucide-react";
import { use } from "react";

export default function HomePage() {

  const [gallerys,setGallerys]=React.useState([])
  React.useEffect(()=>{
    fetch('http://localhost:5000/gallery')
    .then(res=>res.json())
    .then(data=>setGallerys(data))
  },[gallerys])
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">

      {/* ================= HERO ================= */}
      <section className="relative bg-gradient-to-br from-green-600 to-emerald-700 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block bg-white/20 px-4 py-1 rounded-full text-sm mb-6">
              Reduce Waste • Feed Humanity
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
              Save Food. <br /> Serve Humanity.
            </h1>
            <p className="text-lg text-white/90 mb-10">
              A digital platform connecting surplus food with people in need.
              Together, we reduce food waste, fight hunger, and protect our planet.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-green-700 px-8 py-3 rounded-xl font-semibold hover:scale-105 transition">
                Get Started
              </button>
              <button className="border border-white/70 px-8 py-3 rounded-xl hover:bg-white hover:text-green-700 transition">
                Learn More
              </button>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
              alt="Food Donation"
              className="rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4">
            What We Offer
          </h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
            Our services are designed to reduce food waste while ensuring safe
            and efficient distribution to those who need it most.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
            <ServiceCard
              icon={<HeartHandshake size={32} />}
              title="Donate Food"
              desc="Donate surplus food from homes, restaurants, and events to verified NGOs."
            />
            <ServiceCard
              icon={<ShoppingCart size={32} />}
              title="Food Corner"
              desc="Affordable food ordering system with distance-based delivery."
            />
            <ServiceCard
              icon={<Users size={32} />}
              title="Community Events"
              desc="Food drives, awareness programs, and social welfare events."
            />
          </div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section className="py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-16">
            Our Impact Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            <ProjectCard
              title="Community Food Drives"
              desc="Collecting surplus food and distributing it to underserved communities."
              img="https://images.unsplash.com/photo-1580894894512-f7e33a12422e"
            />
            <ProjectCard
              title="School Awareness Programs"
              desc="Educating students on food waste reduction and sustainability."
              img="https://images.unsplash.com/photo-1599058917213-52a1a8c0f1f6"
            />
            <ProjectCard
              title="Food Recovery Network"
              desc="Partnering with restaurants to rescue leftover food safely."
              img="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
            />
          </div>
        </div>
      </section>

      {/* ================= FOOD CORNER ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
            alt="Food Corner"
            className="rounded-3xl shadow-xl"
          />
          <div>
            <h2 className="text-3xl font-bold mb-6">Food Corner</h2>
            <p className="text-gray-600 mb-8">
              Browse food items, place orders, track delivery with live location,
              and pay securely through our integrated system.
            </p>
            <button className="bg-green-600 text-white px-8 py-3 rounded-xl hover:bg-green-700 transition">
              Explore Food
            </button>
          </div>
        </div>
      </section>

      {/* ================= GALLERY ================= */}
  <section className="py-24 bg-gray-50">
  <div className="max-w-7xl mx-auto px-6">
    <h2 className="text-3xl font-bold text-center mb-4">Gallery</h2>
    <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
      A glimpse of our food drives, community events, and impact moments.
    </p>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {gallerys.slice(0, 8).map((img) => (
        <div
          key={img?._id}
          className="relative group overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition"
        >
          <img
            src={img?.imageUrl}
            alt={img?.title}
            className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-300"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-end">
            <p className="text-white text-sm font-medium px-4 py-3">
              {img?.title || "Gallery Image"}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* ================= CONTACT ================= */}
      <section className="py-24 bg-emerald-700 text-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-16">
          <div>
            <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
            <p className="flex items-center gap-3 mb-4">
              <PhoneCall size={18} /> +880 1XXX-XXXXXX
            </p>
            <p className="flex items-center gap-3">
              <MapPin size={18} /> Dhaka, Bangladesh
            </p>
          </div>

          <div className="md:col-span-2">
            <iframe
              title="map"
              className="w-full h-72 rounded-2xl border-0"
              src="https://maps.google.com/maps?q=dhaka&t=&z=13&ie=UTF8&iwloc=&output=embed"
            />
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gray-900 text-gray-300 py-14">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          <div>
            <h4 className="text-lg font-semibold mb-3">
              Waste Food Management
            </h4>
            <p className="text-sm text-gray-400">
              Reducing food waste and feeding communities responsibly.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>About Us</li>
              <li>Partners</li>
              <li>Admin Portal</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Emergency Hotline</h4>
            <p className="text-sm text-gray-400">24/7 Support</p>
            <p className="text-2xl font-bold text-green-400">999</p>
          </div>
        </div>

        <p className="text-center text-xs text-gray-500 mt-10">
          © 2026 Waste Food Management. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function ServiceCard({ icon, title, desc }) {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition text-center">
      <div className="flex justify-center text-green-600 mb-5">
        {icon}
      </div>
      <h4 className="text-xl font-semibold mb-3">{title}</h4>
      <p className="text-sm text-gray-600">{desc}</p>
    </div>
  );
}

function ProjectCard({ title, desc, img }) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition">
      <img src={img} alt={title} className="h-52 w-full object-cover" />
      <div className="p-6">
        <h4 className="text-xl font-semibold mb-2">{title}</h4>
        <p className="text-gray-600 text-sm">{desc}</p>
      </div>
    </div>
  );
}
