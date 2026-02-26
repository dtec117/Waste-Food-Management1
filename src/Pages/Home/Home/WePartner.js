import React from "react";
import { motion } from "framer-motion";
import { Shield, Bell, Building2, Award } from "lucide-react";

const partners = [
  {
    name: "Mircom",
    desc: "Fire alarm control panels and detection systems",
    tags: ["Control Panels", "Voice Evacuation", "Detection Systems"],
    icon: <Building2 size={28} />,
    gradient: "from-indigo-500 to-indigo-700",
  },
  {
    name: "NAFFCO",
    desc: "Fire doors and passive protection solutions",
    tags: ["Fire Doors", "Fire Curtains", "PPE Equipment"],
    icon: <Shield size={28} />,
    gradient: "from-red-500 to-red-700",
  },
  {
    name: "Securiton",
    desc: "Swiss precision fire detection technology",
    tags: ["Aspirating Detection", "Linear Heat", "Beam Detectors"],
    icon: <Award size={28} />,
    gradient: "from-green-500 to-green-700",
  },
  {
    name: "Simplex",
    desc: "Intelligent fire safety systems",
    tags: ["TrueAlarm Systems", "Multi-Sensors", "Notification"],
    icon: <Bell size={28} />,
    gradient: "from-purple-500 to-purple-700",
  },
];

export default function WePartner() {
  return (
    <section className="bg-gray-50 py-16 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto text-center">

        {/* Top Description */}
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          We partner with world-leading manufacturers to bring you the best fire safety
          products in Bangladesh
        </p>

        {/* Cards Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden group"
            >
              {/* Gradient Header */}
              <div
                className={`bg-gradient-to-r ${partner.gradient} h-24 flex items-center justify-center relative`}
              >
                <div className="bg-white/20 backdrop-blur-md p-4 rounded-full text-white shadow-lg">
                  {partner.icon}
                </div>

                <span className="absolute top-3 right-4 text-white opacity-70 group-hover:translate-x-1 transition">
                  →
                </span>
              </div>

              {/* Content */}
              <div className="p-6 text-left">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {partner.name}
                </h3>

                <p className="text-gray-500 text-sm mb-4">
                  {partner.desc}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {partner.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Button */}
        <div className="mt-12">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full shadow-md transition duration-300">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
