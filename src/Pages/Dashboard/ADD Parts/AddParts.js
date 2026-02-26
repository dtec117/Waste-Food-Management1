import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import axios from "axios";

export default function AddParts() {
  const [part, setPart] = useState({
    name: "",
    company: "",
    price: "",
    quantity: "",
    rating: "",
    image: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPart({ ...part, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    // Simple validation
    if (
      !part.name ||
      !part.company ||
      !part.price ||
      !part.quantity ||
      !part.rating ||
      !part.image
    ) {
      setMessage("Please fill in all required fields.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post("http://localhost:5000/parts", part);
      if (response.data.insertedId) {
        setMessage("✅ Part added successfully!");
        setPart({
          name: "",
          company: "",
          price: "",
          quantity: "",
          rating: "",
          image: "",
          description: "",
        });
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Failed to add part. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center py-10">
      <Helmet>
        <title>Add New Parts | E-Garage Admin</title>
      </Helmet>

      <h1 className="text-4xl font-bold mb-8 text-gray-800">
        Add New Car Parts
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg space-y-5"
      >
        {/* Name */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Parts Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={part.name}
            onChange={handleChange}
            placeholder="Enter parts name, e.g., Brake Pads"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          />
        </div>

        {/* Company */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Company <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="company"
            value={part.company}
            onChange={handleChange}
            placeholder="Enter company name, e.g., Bosch"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          />
        </div>

        {/* Price and Quantity */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block mb-2 font-medium text-gray-700">
              Price (BDT) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="price"
              value={part.price}
              onChange={handleChange}
              placeholder="Enter price, e.g., 1200"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div className="flex-1">
            <label className="block mb-2 font-medium text-gray-700">
              Quantity <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="quantity"
              value={part.quantity}
              onChange={handleChange}
              placeholder="Enter quantity, e.g., 50"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Rating */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Rating (0-5) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            step="0.1"
            min="0"
            max="5"
            name="rating"
            value={part.rating}
            onChange={handleChange}
            placeholder="Enter rating, e.g., 4.5"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          />
        </div>

        {/* Image URL */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Image URL <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="image"
            value={part.image}
            onChange={handleChange}
            placeholder="Enter image URL, e.g., https://example.com/image.jpg"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Description
          </label>
          <textarea
            name="description"
            value={part.description}
            onChange={handleChange}
            placeholder="Enter a brief description of the part"
            rows={4}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none resize-none"
          />
        </div>

        {/* Message */}
        {message && (
          <p
            className={`font-medium ${
              message.includes("success") ? "text-green-600" : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition shadow-md"
        >
          {loading ? "Adding..." : "Add Parts"}
        </button>
      </form>
    </div>
  );
}
