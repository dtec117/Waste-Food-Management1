import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { User, Mail, Lock, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";

export default function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Signup Data:", formData);
    alert("Account created successfully (demo)");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <Helmet>
        <title>Sign Up | AutoMan</title>
        <meta name="description" content="Create an AutoMan account" />
      </Helmet>

      <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-8">
        <h2 className="text-3xl font-bold text-center mb-2">
          Create Account
        </h2>
        <p className="text-gray-500 text-center mb-6">
          Join AutoMan and manage your vehicle services
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* NAME */}
          <div>
            <label className="text-sm font-medium">Full Name</label>
            <div className="flex items-center border rounded px-3 py-2 mt-1">
              <User className="text-gray-400 mr-2" size={18} />
              <input
                type="text"
                name="name"
                required
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                className="w-full outline-none"
              />
            </div>
          </div>

          {/* EMAIL */}
          <div>
            <label className="text-sm font-medium">Email</label>
            <div className="flex items-center border rounded px-3 py-2 mt-1">
              <Mail className="text-gray-400 mr-2" size={18} />
              <input
                type="email"
                name="email"
                required
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full outline-none"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm font-medium">Password</label>
            <div className="flex items-center border rounded px-3 py-2 mt-1">
              <Lock className="text-gray-400 mr-2" size={18} />
              <input
                type="password"
                name="password"
                required
                placeholder="Create strong password"
                value={formData.password}
                onChange={handleChange}
                className="w-full outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-600 text-white py-3 rounded font-semibold flex items-center justify-center gap-2 hover:bg-emerald-700 transition"
          >
            <UserPlus size={18} /> Sign Up
          </button>
        </form>

        <p className="text-center text-sm mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-emerald-600 font-medium">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
