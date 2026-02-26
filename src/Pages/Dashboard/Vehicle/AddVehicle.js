import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AddVehicle() {
  const [vehicleType, setVehicleType] = useState("car");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [rating, setRating] = useState("");
  const [price, setPrice] = useState("");
  const [engine, setEngine] = useState("");
  const [mileage, setMileage] = useState("");
  const [topSpeed, setTopSpeed] = useState("");
  const [fuel, setFuel] = useState("");
  const [transmission, setTransmission] = useState("");
  const [color, setColor] = useState("");
  const [condition, setCondition] = useState("");
  const [brake, setBrake] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const apiKey = "c70a5fc10619997bd7315f2bf28d0f3e";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageUrl = "";

      // Upload image
      if (imageFile) {
        const formData = new FormData();
        formData.append("image", imageFile);

        const imgRes = await axios.post(
          `https://api.imgbb.com/1/upload?key=${apiKey}`,
          formData
        );

        imageUrl = imgRes.data.data.url;
      }

      const newVehicle = {
        type: vehicleType,
        name,
        company,
        rating: parseFloat(rating),
        price: parseInt(price),
        engine,
        mileage,
        topSpeed: vehicleType === "bike" ? topSpeed : "",
        fuel,
        transmission,
        color,
        condition,
        brake: vehicleType === "bike" ? brake : "",
        description,
        image: imageUrl,
      };

      const response = await fetch("http://localhost:5000/vehicles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newVehicle),
      });

      if (!response.ok) {
        throw new Error("Failed to add vehicle");
      }

      alert("Vehicle Added Successfully ✅");

      // Reset form
      setName("");
      setCompany("");
      setRating("");
      setPrice("");
      setEngine("");
      setMileage("");
      setTopSpeed("");
      setFuel("");
      setTransmission("");
      setColor("");
      setCondition("");
      setBrake("");
      setDescription("");
      setImageFile(null);

    } catch (error) {
      console.error(error);
      alert("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

    useEffect(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);

  return (
    <div className="min-h-screen bg-gray-100  px-6">
      <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">
        Add Vehicle
      </h1>

      <form
        className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg grid gap-5"
        onSubmit={handleSubmit}
      >
        {/* Vehicle Type */}
        <div>
          <label className="font-semibold block mb-2">Vehicle Type</label>
          <select
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value)}
            className="w-full border p-2 rounded-lg"
          >
            <option value="car">Car</option>
            <option value="bike">Bike</option>
          </select>
        </div>

        {/* Name & Company */}
        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 rounded-lg"
            required
          />
          <input
            type="text"
            placeholder="Company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="border p-2 rounded-lg"
            required
          />
        </div>

        {/* Rating & Condition */}
        <div className="grid md:grid-cols-2 gap-4">
          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="border p-2 rounded-lg"
            required
          >
            <option value="">Select Rating</option>
            <option value="3">3★</option>
            <option value="4">4★</option>
            <option value="4.5">4.5★</option>
            <option value="5">5★</option>
          </select>

          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            className="border p-2 rounded-lg"
            required
          >
            <option value="">Select Condition</option>
            <option value="New">New</option>
            <option value="Used">Used</option>
          </select>
        </div>

        {/* Price & Engine */}
        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="border p-2 rounded-lg"
            required
          />
          <input
            type="text"
            placeholder="Engine"
            value={engine}
            onChange={(e) => setEngine(e.target.value)}
            className="border p-2 rounded-lg"
            required
          />
        </div>

        {/* Mileage */}
        <input
          type="number"
          placeholder="Mileage"
          value={mileage}
          onChange={(e) => setMileage(e.target.value)}
          className="border p-2 rounded-lg"
          required
        />

        {/* Fuel (Select) */}
        <select
          value={fuel}
          onChange={(e) => setFuel(e.target.value)}
          className="border p-2 rounded-lg"
          required
        >
          <option value="">Select Fuel Type</option>
          <option value="Petrol">Petrol</option>
          <option value="Diesel">Diesel</option>
          <option value="Electric">Electric</option>
          <option value="Hybrid">Hybrid</option>
        </select>

        {/* Transmission (Select) */}
        <select
          value={transmission}
          onChange={(e) => setTransmission(e.target.value)}
          className="border p-2 rounded-lg"
          required
        >
          <option value="">Select Transmission</option>
          <option value="Manual">Manual</option>
          <option value="Automatic">Automatic</option>
          <option value="CVT">CVT</option>
        </select>

        {/* Color */}
        <input
          type="text"
          placeholder="Color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="border p-2 rounded-lg"
          required
        />

        {/* Bike Fields */}
        {vehicleType === "bike" && (
          <>
            <input
              type="number"
              placeholder="Top Speed"
              value={topSpeed}
              onChange={(e) => setTopSpeed(e.target.value)}
              className="border p-2 rounded-lg"
              required
            />

            {/* Brake Select */}
            <select
              value={brake}
              onChange={(e) => setBrake(e.target.value)}
              className="border p-2 rounded-lg"
              required
            >
              <option value="">Select Brake Type</option>
              <option value="Single Disc">Single Disc</option>
              <option value="Dual Disc">Dual Disc</option>
              <option value="Drum Brake">Drum Brake</option>
              <option value="ABS">ABS</option>
            </select>
          </>
        )}

        {/* Description */}
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 rounded-lg"
          rows={4}
          required
        />

        {/* Image Upload */}
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
          className="border p-2 rounded-lg"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 transition"
        >
          {loading ? "Adding..." : "Add Vehicle"}
        </button>
      </form>
    </div>
  );
}
