
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, MapPin, Trash2, ArrowLeft } from "lucide-react";
import "./Favorites.css";

function Favorites() {
  const [places, setPlaces] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("theniFavorites") || "[]");
    } catch {
      return [];
    }
  });
  const [loading, setLoading] = useState(true);

  // Get Tourist Places from Django API
  useEffect(() => {
    fetch("https://theni-tourism-byqj.onrender.com/api/places/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load places");
        }
        return response.json();
      })
      .then((data) => {
        setPlaces(Array.isArray(data) ? data : data.results || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  // Save favorites
  useEffect(() => {
    localStorage.setItem("theniFavorites", JSON.stringify(favorites));
  }, [favorites]);

  // Remove Favorite
  const removeFavorite = (id) => {
    const updatedFavorites = favorites.filter(
      (item) => item !== String(id)
    );

    setFavorites(updatedFavorites);
  };

  // Show saved places
  const savedPlaces = places.filter((place) =>
    favorites.includes(String(place.id))
  );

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
              <div className="favorite-card" key={place.id}>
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

                    <button onClick={() => removeFavorite(place.id)}>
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
