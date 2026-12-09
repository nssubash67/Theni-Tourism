
import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import {
  MapPin,
  CalendarDays,
  ArrowLeft,
  Heart,
} from "lucide-react";
import "./PlaceDetails.css";

const API_URL = "https://theni-tourism-byqj.onrender.com/api/";

function PlaceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [place, setPlace] = useState(null);
  const [favorite, setFavorite] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const token = localStorage.getItem("authToken");

  // Load Tourist Place and current user's favorites
  useEffect(() => {
    const fetchData = async () => {
      try {
        const placeResponse = await fetch(
          `${API_URL}places/${id}/`
        );

        if (placeResponse.status === 404) {
          throw new Error("Tourist place not found");
        }

        if (!placeResponse.ok) {
          throw new Error("Failed to load tourist place");
        }

        const placeData = await placeResponse.json();
        setPlace(placeData);

        // Fetch favorites only when logged in
        if (token) {
          const favoriteResponse = await fetch(
            `${API_URL}favorites/`,
            {
              headers: {
                Authorization: `Token ${token}`,
              },
            }
          );

          if (favoriteResponse.status === 401) {
            localStorage.removeItem("authToken");
            localStorage.removeItem("user");
            navigate("/login");
            return;
          }

          if (!favoriteResponse.ok) {
            throw new Error("Failed to load favorites");
          }

          const favoriteData = await favoriteResponse.json();

          const favoriteList = Array.isArray(favoriteData)
            ? favoriteData
            : favoriteData.results || [];

          const existingFavorite = favoriteList.find(
            (item) => String(item.place) === String(placeData.id)
          );

          setFavorite(existingFavorite || null);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, token, navigate]);

  const isFavorite = Boolean(favorite);

  // Add or Remove Favorite through Django API
  const toggleFavorite = async () => {
    if (!token) {
      navigate("/login");
      return;
    }

    if (saving) return;

    setSaving(true);

    try {
      if (isFavorite) {
        const response = await fetch(
          `${API_URL}favorites/${favorite.id}/`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Token ${token}`,
            },
          }
        );

        if (response.status === 401) {
          localStorage.removeItem("authToken");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to remove favorite");
        }

        setFavorite(null);
      } else {
        const response = await fetch(
          `${API_URL}favorites/`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Token ${token}`,
            },
            body: JSON.stringify({
              place: place.id,
            }),
          }
        );

        if (response.status === 401) {
          localStorage.removeItem("authToken");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to add favorite");
        }

        const data = await response.json();
        setFavorite(data);
      }
    } catch (err) {
      console.error("Favorite error:", err);
      alert(err.message);
    } finally {
      setSaving(false);
    }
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

        <div className="details-content">
          <section className="details-main">

            <div className="details-heading">
              <div>
                <span className="small-heading">
                  EXPLORE THENI
                </span>

                <h2>About {place.name}</h2>
              </div>

              <button
                type="button"
                onClick={toggleFavorite}
                disabled={saving}
                className="favorite-btn"
                aria-pressed={isFavorite}
              >
                <Heart
                  size={20}
                  fill={isFavorite ? "red" : "none"}
                  color={isFavorite ? "red" : "currentColor"}
                />

                {saving
                  ? "Please wait..."
                  : isFavorite
                  ? "Remove Favorite"
                  : "Add to Favorites"}
              </button>
            </div>

            <p className="place-description">
              {place.description}
            </p>

            <div className="address-section">
              <div>
                <h3>Entry Fee</h3>
                <p>₹{place.entry_fee ?? "Not specified"}</p>
              </div>
            </div>

            <div className="address-section">
              <MapPin size={22} />

              <div>
                <h3>Location</h3>
                <p>{place.location}</p>
              </div>
            </div>
          </section>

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
