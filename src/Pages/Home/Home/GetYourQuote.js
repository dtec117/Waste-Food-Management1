import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, Send } from "lucide-react";

export default function GetYourQuote() {
  return (
    <section className="bg-slate-900 bg-gradient-to-r from-indigo-950 via-purple-950 to-indigo-900 text-white py-20 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get Your <span className="text-red-500">Free Quote</span> Today!
          </h2>

          <p className="text-gray-300 mb-6">
            Protect your property with Bangladesh's leading fire safety experts.
            Contact us now for a comprehensive assessment and customized solution.
          </p>

          <h4 className="font-semibold mb-4">We Provide:</h4>

          <ul className="space-y-2 text-gray-300 mb-6">
            <li>• Supply and Installation of all kinds of Fire Suppression Systems</li>
            <li>• Fire Extinguisher Supply and Maintenance</li>
            <li>• Annual Maintenance Contract for Fire Protection Systems</li>
            <li>• New Fire Protection System Installation for Buildings</li>
          </ul>

          <div className="space-y-3 text-gray-300">
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-indigo-400" />
              <span>+880 2 8811234</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-indigo-400" />
              <span>info@icelbd.com</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white text-gray-800 rounded-2xl shadow-xl p-8"
        >
          <h3 className="text-xl font-semibold mb-6">Request a Quote</h3>

          <form className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name *"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 outline-none"
              />
              <input
                type="text"
                placeholder="Phone Number *"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>

            <input
              type="email"
              placeholder="Email Address *"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 outline-none"
            />

            <select className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 outline-none">
              <option>Select a Service</option>
              <option>Fire Alarm System</option>
              <option>Fire Suppression System</option>
              <option>Fire Doors</option>
              <option>Maintenance Contract</option>
            </select>

            <textarea
              rows="4"
              placeholder="Tell us about your requirements..."
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 outline-none"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg flex items-center justify-center gap-2 transition"
            >
              <Send size={18} />
              Send Message
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}
