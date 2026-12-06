
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./AddPlace.css";

const API = "https://theni-tourism-byqj.onrender.com/api/";

function EditPlace() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    description: "",
    image: "",
    entry_fee: "",
    best_time_to_visit: ""
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchPlace = async () => {
      try {
        const response = await fetch(`${API}places/${id}/`);

        if (!response.ok) {
          throw new Error("Unable to load place");
        }

        const data = await response.json();

        setFormData({
          name: data.name || "",
          location: data.location || "",
          description: data.description || "",
          image: data.image || "",
          entry_fee: data.entry_fee ?? "",
          best_time_to_visit: data.best_time_to_visit || ""
        });
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPlace();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API}places/${id}/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Token ${localStorage.getItem("authToken")}`
        },
        body: JSON.stringify({
          ...formData,
          entry_fee: Number(formData.entry_fee)
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.log(errorData);
        throw new Error("Unable to update place");
      }

      alert("Tourist place updated successfully!");
      navigate("/admin-dashboard");

    } catch (error) {
      console.error(error);
      setMessage(error.message);
    }
  };

  if (loading) {
    return <p>Loading place details...</p>;
  }

  return (
    <div className="add-place-container">
      <div className="add-place-card">
        <h2>Edit Tourist Place</h2>
        <p className="add-place-subtitle">
          Update tourist destination details
        </p>

        <form className="add-place-form" onSubmit={handleSubmit}>
          <label>Place Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Location</label>
          <input
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <label>Image URL</label>
          <input
            name="image"
            value={formData.image}
            onChange={handleChange}
          />

          <label>Entry Fee (₹)</label>
          <input
            type="number"
            name="entry_fee"
            min="0"
            value={formData.entry_fee}
            onChange={handleChange}
            required
          />

          <label>Best Time to Visit</label>
          <input
            name="best_time_to_visit"
            value={formData.best_time_to_visit}
            onChange={handleChange}
          />

          <button type="submit" className="add-place-btn">
            Update Tourist Place
          </button>
        </form>

        {message && (
          <p className="add-place-message">{message}</p>
        )}
      </div>
    </div>
  );
}

export default EditPlace;
