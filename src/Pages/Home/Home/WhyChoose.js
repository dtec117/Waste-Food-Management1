import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Users,
  BadgeCheck,
  Clock,
  Wrench,
  Headphones,
} from "lucide-react";

const features = [
  {
    icon: <ShieldCheck size={28} />,
    title: "Government Certified",
    desc: "Fully licensed and certified by Bangladesh Fire Service and Civil Defence",
  },
  {
    icon: <Users size={28} />,
    title: "Expert Team",
    desc: "Highly trained and experienced professionals with years of expertise",
  },
  {
    icon: <BadgeCheck size={28} />,
    title: "Quality Assurance",
    desc: "We use only certified, high-quality equipment from trusted manufacturers",
  },
  {
    icon: <Clock size={28} />,
    title: "24/7 Support",
    desc: "Round-the-clock emergency support and rapid response team",
  },
  {
    icon: <Wrench size={28} />,
    title: "Complete Solutions",
    desc: "From design to installation and maintenance – we handle everything",
  },
  {
    icon: <Headphones size={28} />,
    title: "Customer Focused",
    desc: "Dedicated to providing exceptional service and customer satisfaction",
  },
];

const stats = [
  { number: "500+", label: "Projects Completed" },
  { number: "10+", label: "Years Experience" },
  { number: "24/7", label: "Support Available" },
  { number: "100%", label: "Customer Satisfaction" },
];

export default function WhyChoose() {
  return (
    <section className=" bg-gray-900 bg-gradient-to-r from-indigo-950 via-purple-950 to-indigo-900 text-white py-20 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Why Choose <span className="text-indigo-400">ICEL Bangladesh</span>
        </h2>

        <p className="text-gray-300 max-w-2xl mx-auto mb-14">
          With years of experience and a commitment to excellence, we are your
          trusted partner for all fire safety and security needs.
        </p>

        {/* Features Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mb-16">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white text-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition"
            >
              <div className="bg-indigo-100 text-indigo-600 p-3 rounded-full w-fit mb-4">
                {item.icon}
              </div>

              <h3 className="font-semibold text-lg mb-2">
                {item.title}
              </h3>

              <p className="text-sm text-gray-600">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index}>
              <h3 className="text-3xl font-bold text-indigo-400">
                {stat.number}
              </h3>
              <p className="text-gray-300 text-sm mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
