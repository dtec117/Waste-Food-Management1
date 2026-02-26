import React from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-600 to-emerald-500 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg opacity-90">
            Reach out to us for food donations, support, partnerships, or emergency requests.
          </p>
        </div>
      </header>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
              <p className="text-gray-600">
                We are always ready to support food donors, volunteers, and people in need.
              </p>
            </div>

            <div className="space-y-5">
              <InfoItem icon={<Phone />} title="Hotline" value="999 (24/7 Support)" />
              <InfoItem icon={<Mail />} title="Email" value="support@wastefoodmanagement.org" />
              <InfoItem icon={<MapPin />} title="Office Address" value="Dhaka, Bangladesh" />
              <InfoItem icon={<Clock />} title="Working Hours" value="24/7 Service Available" />
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-lg p-10">
            <h3 className="text-2xl font-semibold mb-6">Send Us a Message</h3>
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Subject</label>
                <input
                  type="text"
                  placeholder="How can we help you?"
                  className="w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Message</label>
                <textarea
                  rows="5"
                  placeholder="Write your message here..."
                  className="w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition"
              >
                <Send size={18} /> Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-emerald-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Emergency Food Support?</h2>
          <p className="mb-6 opacity-90">
            Call our hotline anytime. We respond quickly to urgent food requests.
          </p>
          <button className="bg-white text-emerald-600 px-8 py-3 rounded-xl font-semibold hover:scale-105 transition">
            Call Now: 999
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-lg font-semibold mb-2">Waste Food Management</h4>
            <p className="text-sm">
              Reducing food waste and feeding lives through technology and compassion.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Quick Links</h4>
            <ul className="text-sm space-y-2">
              <li>Home</li>
              <li>Services</li>
              <li>Events</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Contact</h4>
            <p className="text-sm">support@wastefoodmanagement.org</p>
            <p className="text-green-400 font-bold">999</p>
          </div>
        </div>
        <p className="text-center text-xs mt-6">
          © 2026 Waste Food Management. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

function InfoItem({ icon, title, value }) {
  return (
    <div className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow">
      <div className="text-emerald-600">{icon}</div>
      <div>
        <h4 className="font-semibold">{title}</h4>
        <p className="text-sm text-gray-600">{value}</p>
      </div>
    </div>
  );
}
