
import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  MapPin,
  CalendarDays,
  ArrowLeft,
  Heart,
} from "lucide-react";
import "./PlaceDetails.css";

function PlaceDetails() {
  const { id } = useParams();

  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load saved favorite IDs
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("theniFavorites") || "[]");
    } catch {
      return [];
    }
  });

  // Get Tourist Place details from Django API
  useEffect(() => {
    fetch(`https://theni-tourism-byqj.onrender.com/api/places/${id}/`)
      .then((response) => {
        if (response.status === 404) {
          throw new Error("Tourist place not found");
        }

        if (!response.ok) {
          throw new Error("Failed to load tourist place");
        }

        return response.json();
      })
      .then((data) => {
        setPlace(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  // Check whether this place is already a favorite
  const isFavorite = place
    ? favorites.includes(String(place.id))
    : false;

  // Add or Remove Favorite
  const toggleFavorite = () => {
    const placeId = String(place.id);

    const updatedFavorites = isFavorite
      ? favorites.filter((item) => item !== placeId)
      : [...favorites, placeId];

    setFavorites(updatedFavorites);
    localStorage.setItem(
      "theniFavorites",
      JSON.stringify(updatedFavorites)
    );
  };

  if (loading) {
    return (
      <div className="details-not-found">
        <h2>Loading Tourist Place...</h2>
      </div>
    );
  }

  if (error || !place) {
    return (
      <div className="details-not-found">
        <h1>Tourist Place Not Found</h1>
        <p>{error || "The requested place is not available."}</p>

        <Link to="/places" className="back-button">
          <ArrowLeft size={18} />
          Back to Places
        </Link>
      </div>
    );
  }

  return (
    <div className="details-page">
      <div className="details-container">

        <Link to="/places" className="back-link">
          <ArrowLeft size={18} />
          Back to Tourist Places
        </Link>

        {/* Hero Section */}
        <div className="details-hero">
          <img
            src={
              place.image ||
              "https://via.placeholder.com/1200x500?text=Theni+Tourism"
            }
            alt={place.name}
          />

          <div className="details-hero-overlay">
            <span className="details-category">
              Tourist Place
            </span>

            <h1>{place.name}</h1>

            <p>
              <MapPin size={18} />
              {place.location}
            </p>
          </div>
        </div>

        {/* Details Content */}
        <div className="details-content">
          <section className="details-main">

            <div className="details-heading">
              <div>
                <span className="small-heading">
                  EXPLORE THENI
                </span>

                <h2>About {place.name}</h2>
              </div>

              {/* Favorite Button */}
              <button
                type="button"
                onClick={toggleFavorite}
                className="favorite-btn"
                aria-pressed={isFavorite}
              >
                <Heart
                  size={20}
                  fill={isFavorite ? "red" : "none"}
                  color={isFavorite ? "red" : "currentColor"}
                />

                {isFavorite
                  ? "Remove Favorite"
                  : "Add to Favorites"}
              </button>
            </div>

            <p className="place-description">
              {place.description}
            </p>

            {/* Entry Fee */}
            <div className="address-section">
              <div>
                <h3>Entry Fee</h3>
                <p>₹{place.entry_fee ?? "Not specified"}</p>
              </div>
            </div>

            {/* Location */}
            <div className="address-section">
              <MapPin size={22} />

              <div>
                <h3>Location</h3>
                <p>{place.location}</p>
              </div>
            </div>
          </section>

          {/* Visit Information */}
          <aside className="details-sidebar">
            <div className="visit-card">
              <h2>Plan Your Visit</h2>

              <div className="visit-info">
                <CalendarDays size={22} />

                <div>
                  <span>Best Time to Visit</span>

                  <strong>
                    {place.best_time_to_visit || "Not specified"}
                  </strong>
                </div>
              </div>

              <Link to="/places" className="explore-button">
                Explore More Places
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default PlaceDetails;
