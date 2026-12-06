
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  CalendarDays,
  Users,
  Wallet,
  ArrowLeft,
  Trash2
} from "lucide-react";
import "./TripPlanner.css";

const API_URL = "https://theni-tourism-byqj.onrender.com/api/trips/";

function TripPlanner() {
  const [place, setPlace] = useState("Suruli Falls");
  const [date, setDate] = useState("");
  const [days, setDays] = useState(2);
  const [persons, setPersons] = useState(2);
  const [budget, setBudget] = useState(2000);

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch trips from Django / MySQL
  const fetchTrips = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to fetch trips");
      }

      const data = await response.json();

      setTrips(Array.isArray(data) ? data : data.results || []);
    } catch (error) {
      console.error("Fetch trips error:", error);
      alert("Unable to load trips. Please check backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, []);

  const totalBudget =
    Number(budget) * Number(persons) * Number(days);

  // Save trip to Django / MySQL
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newTrip = {
      place,
      date,
      days: Number(days),
      persons: Number(persons),
      budget: totalBudget
    };

    try {
      setSaving(true);

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newTrip)
      });

      if (!response.ok) {
        throw new Error("Trip save failed");
      }

      const savedTrip = await response.json();

      setTrips((previous) => [savedTrip, ...previous]);

      window.dispatchEvent(new Event("tripsUpdated"));

      alert("Trip saved successfully in MySQL!");

      setDate("");
      setDays(2);
      setPersons(2);
      setBudget(2000);

    } catch (error) {
      console.error("Save trip error:", error);
      alert("Unable to save trip. Please check backend server.");
    } finally {
      setSaving(false);
    }
  };

  // Delete trip from Django / MySQL
  const deleteTrip = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this trip?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}${id}/`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Trip deletion failed");
      }

      setTrips((previous) =>
        previous.filter((trip) => trip.id !== id)
      );

      window.dispatchEvent(new Event("tripsUpdated"));

      alert("Trip deleted successfully!");

    } catch (error) {
      console.error("Delete trip error:", error);
      alert("Unable to delete trip.");
    }
  };

  return (
    <div className="trip-page">

      <header className="trip-header">
        <Link to="/dashboard" className="trip-back">
          <ArrowLeft size={18} /> Dashboard
        </Link>

        <h2>Theni Trip Planner</h2>
      </header>

      <main className="trip-container">

        <h1>Plan Your Dream Trip</h1>
        <p>Create your travel plan and explore beautiful Theni.</p>

        <form className="trip-form" onSubmit={handleSubmit}>

          <label>
            <MapPin size={18} /> Select Tourist Place
          </label>

          <select
            value={place}
            onChange={(e) => setPlace(e.target.value)}
          >
            <option>Suruli Falls</option>
            <option>Meghamalai</option>
            <option>Vaigai Dam</option>
            <option>Kurangani</option>
            <option>Kumbakkarai Falls</option>
            <option>Veerapandi River</option>
            <option>Chinna Suruli Falls</option>
            <option>Sothuparai Dam</option>
            <option>Ellapatti River</option>
            <option>Bodi Mettu</option>
            <option>Thekkady</option>
            <option>Kodaikanal</option>
          </select>

          <label>
            <CalendarDays size={18} /> Travel Date
          </label>

          <input
            type="date"
            value={date}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <div className="trip-row">

            <div>
              <label>Number of Days</label>

              <input
                type="number"
                min="1"
                max="30"
                value={days}
                onChange={(e) => setDays(e.target.value)}
                required
              />
            </div>

            <div>
              <label>
                <Users size={18} /> Persons
              </label>

              <input
                type="number"
                min="1"
                max="50"
                value={persons}
                onChange={(e) => setPersons(e.target.value)}
                required
              />
            </div>

          </div>

          <label>
            <Wallet size={18} /> Budget per Person / Day (₹)
          </label>

          <input
            type="number"
            min="1"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            required
          />

          <div className="trip-budget">
            <span>Estimated Total Budget</span>

            <h2>
              ₹{totalBudget.toLocaleString("en-IN")}
            </h2>

            <small>Budget × Persons × Days</small>
          </div>

          <button
            type="submit"
            className="trip-submit"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save My Trip"}
          </button>

        </form>

        <section className="saved-trips">

          <h2>My Planned Trips ({trips.length})</h2>

          {loading ? (
            <p>Loading trips...</p>
          ) : trips.length === 0 ? (
            <p>No trips planned yet.</p>
          ) : (
            trips.map((trip) => (
              <div className="saved-trip-card" key={trip.id}>

                <div>
                  <h3>{trip.place}</h3>

                  <p>Travel Date: {trip.date}</p>

                  <p>
                    {trip.days} Days • {trip.persons} Persons
                  </p>

                  <strong>
                    ₹{Number(trip.budget).toLocaleString("en-IN")}
                  </strong>
                </div>

                <button
                  type="button"
                  onClick={() => deleteTrip(trip.id)}
                >
                  <Trash2 size={18} /> Delete
                </button>

              </div>
            ))
          )}

        </section>

      </main>
    </div>
  );
}

export default TripPlanner;
