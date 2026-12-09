
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, MapPin, Trash2, ArrowLeft } from "lucide-react";
import "./Favorites.css";

const API_URL = "https://theni-tourism-byqj.onrender.com/api/";

function Favorites() {
  const navigate = useNavigate();

  const [places, setPlaces] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("authToken");

  // Fetch user's favorites and all tourist places
  useEffect(() => {
    const fetchFavorites = async () => {
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const headers = {
          Authorization: `Token ${token}`,
        };

        const [placesResponse, favoritesResponse] = await Promise.all([
          fetch(`${API_URL}places/`),
          fetch(`${API_URL}favorites/`, { headers }),
        ]);

        if (
          placesResponse.status === 401 ||
          favoritesResponse.status === 401
        ) {
          localStorage.removeItem("authToken");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }

        if (!placesResponse.ok || !favoritesResponse.ok) {
          throw new Error("Failed to load favorites");
        }

        const placesData = await placesResponse.json();
        const favoritesData = await favoritesResponse.json();

        setPlaces(
          Array.isArray(placesData)
            ? placesData
            : placesData.results || []
        );

        setFavorites(
          Array.isArray(favoritesData)
            ? favoritesData
            : favoritesData.results || []
        );
      } catch (error) {
        console.error("Favorites error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [token, navigate]);

  // Remove favorite from Django API
  const removeFavorite = async (favoriteId) => {
    try {
      const response = await fetch(
        `${API_URL}favorites/${favoriteId}/`,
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

      setFavorites((previous) =>
        previous.filter((item) => item.id !== favoriteId)
      );
    } catch (error) {
      console.error("Remove favorite error:", error);
      alert("Unable to remove favorite. Please try again.");
    }
  };

  // Match favorite records with tourist places
  const savedPlaces = favorites
    .map((favorite) => {
      const place = places.find(
        (item) => String(item.id) === String(favorite.place)
      );

      return place
        ? { ...place, favoriteId: favorite.id }
        : null;
    })
    .filter(Boolean);

  return (
    <div className="favorites-page">
      <header className="favorites-header">
        <Link to="/dashboard" className="favorites-back">
          <ArrowLeft size={18} /> Dashboard
        </Link>

        <h2>
          <Heart fill="red" color="red" />
          My Favorites
        </h2>
      </header>

      <main className="favorites-container">
        <h1>My Favorite Places</h1>
        <p>Your saved tourist destinations in Theni.</p>

        {loading ? (
          <h2>Loading Favorites...</h2>
        ) : savedPlaces.length === 0 ? (
          <div className="empty-favorites">
            <Heart size={55} />
            <h2>No Favorites Yet!</h2>
            <p>
              Explore tourist places and add your favorite destinations.
            </p>
            <Link to="/places">Explore Places</Link>
          </div>
        ) : (
          <div className="favorites-grid">
            {savedPlaces.map((place) => (
              <div className="favorite-card" key={place.favoriteId}>
                <img
                  src={
                    place.image ||
                    "https://via.placeholder.com/400x250?text=Theni+Tourism"
                  }
                  alt={place.name}
                />

                <div className="favorite-info">
                  <h2>{place.name}</h2>

                  <p>
                    <MapPin size={16} />
                    {place.location}
                  </p>

                  <div className="favorite-actions">
                    <Link to={`/places/${place.id}`}>
                      View Details
                    </Link>

                    <button
                      onClick={() => removeFavorite(place.favoriteId)}
                    >
                      <Trash2 size={17} />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Favorites;
