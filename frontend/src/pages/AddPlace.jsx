
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddPlace.css";

function AddPlace() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    description: "",
    image: "",
    entry_fee: "",
    best_time_to_visit: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("authToken");
    console.log("Token exists:", !!token);

    try {
      const response = await fetch(
        "https://theni-tourism-byqj.onrender.com/api/places/",
        {
          method: "POST",
         headers: {
            "Content-Type": "application/json",
            "Authorization": `Token ${token}`
        },
          body: JSON.stringify({
            ...formData,
            entry_fee: Number(formData.entry_fee)
          })
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.log("Status:", response.status);
        console.log("Backend Error:", errorData);

        setMessage(
            `Failed: ${response.status} - ${JSON.stringify(errorData)}`
        );
        return;
      }

      alert("Tourist place added successfully!");
      navigate("/admin-dashboard");

    } catch (error) {
      console.error(error);
      setMessage("Server error. Please try again.");
    }
  };

  
return (
  <div className="add-place-container">
    <div className="add-place-card">
      <h2>Add New Tourist Place</h2>
      <p className="add-place-subtitle">
        Add a beautiful destination to Theni Tourism
      </p>

      <form className="add-place-form" onSubmit={handleSubmit}>
        <label>Place Name</label>
        <input
          name="name"
          placeholder="Enter place name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Location</label>
        <input
          name="location"
          placeholder="Enter location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          placeholder="Enter place description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <label>Image URL</label>
        <input
          name="image"
          placeholder="Enter image URL"
          value={formData.image}
          onChange={handleChange}
        />

        <label>Entry Fee (₹)</label>
        <input
          type="number"
          name="entry_fee"
          placeholder="Enter entry fee"
          value={formData.entry_fee}
          onChange={handleChange}
          min="0"
          required
        />

        <label>Best Time to Visit</label>
        <input
          name="best_time_to_visit"
          placeholder="Example: October to February"
          value={formData.best_time_to_visit}
          onChange={handleChange}
        />

        <button type="submit" className="add-place-btn">
          Add Tourist Place
        </button>
      </form>

      {message && (
        <p className="add-place-message">{message}</p>
      )}
    </div>
  </div>
);  
}

export default AddPlace;
