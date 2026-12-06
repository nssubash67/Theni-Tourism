
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Search, MapPin, Mountain
} from "lucide-react";
import "./Places.css";

function Places() {
  const [placesData, setPlacesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  // Fetch data from Django API
  useEffect(() => {
    fetch("https://theni-tourism-byqj.onrender.com/api/places/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch tourist places");
        }
        return response.json();
      })
      .then((data) => {
        setPlacesData(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Search filter
  const filteredPlaces = placesData.filter((place) => {
    const name = place.name || "";
    const location = place.location || "";

    return (
      name.toLowerCase().includes(search.toLowerCase()) ||
      location.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="places-page">

      

      {/* Banner */}
      <section className="places-banner">
        <div>
          <h1>Tourist Places</h1>
          <p>Explore the best places in Theni district</p>
        </div>
      </section>

      {/* Search */}
      <section className="filter-section">
        <div className="filter-search">
          <Search size={21} />
          <input
            type="text"
            placeholder="Search places..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      {/* Results */}
      <section className="places-results">

        <div className="results-heading">
          <h2>Explore Tourist Places</h2>
          <p>{filteredPlaces.length} places found</p>
        </div>

        {loading && (
          <p>Loading tourist places...</p>
        )}

        {error && (
          <p style={{ color: "red" }}>{error}</p>
        )}

        {!loading && !error && (
          <div className="tourist-grid">

            {filteredPlaces.map((place) => (
              <div className="tourist-card" key={place.id}>

                <img
                  src={
                    place.image ||
                    "https://via.placeholder.com/400x250?text=Theni+Tourism"
                  }
                  alt={place.name}
                />

                <div className="tourist-info">

                  <h3>{place.name}</h3>

                  <span className="place-tag">
                    Tourist Place
                  </span>

                  <p className="place-location">
                    <MapPin size={17} />
                    {place.location}
                  </p>

                  <p>
                    {place.description}
                  </p>

                  <p className="place-entry-fee">
                    <strong>Entry Fee:</strong> ₹{place.entry_fee}
                  </p>

                  <p>
                    Best Time: {place.best_time_to_visit || "Not specified"}
                  </p>

                  <Link
                    to={`/places/${place.id}`}
                    className="place-details-link"
                  >
                    View Details
                  </Link>

                </div>
              </div>
            ))}

          </div>
        )}

        {!loading && !error && filteredPlaces.length === 0 && (
          <div className="empty-results">
            <h3>No Places Found!</h3>
            <p>Try another search.</p>
          </div>
        )}

      </section>

    </div>
  );
}

export default Places;
