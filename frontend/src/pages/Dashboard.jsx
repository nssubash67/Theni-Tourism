
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  MapPin,
  Heart,
  Star,
  CalendarDays,
  Compass
} from "lucide-react";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  // Dashboard Counts
  const [placeCount, setPlaceCount] = useState(0);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const [tripCount, setTripCount] = useState(0);

  // Fetch Tourist Places Count
  useEffect(() => {
    const fetchPlaceCount = async () => {
      try {
        const response = await fetch(
          "https://theni-tourism-byqj.onrender.com/api/places/"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch places");
        }

        const data = await response.json();

        const places = Array.isArray(data)
          ? data
          : data.results || [];

        const totalPlaces = Array.isArray(data)
          ? data.length
          : data.count ?? places.length;

        setPlaceCount(totalPlaces);

      } catch (error) {
        console.error("Places count error:", error);
      }
    };

    fetchPlaceCount();
  }, []);

  // Fetch Dashboard Counts
  useEffect(() => {
    const updateDashboard = async () => {
      try {
        const token = localStorage.getItem("authToken");

        // Favorites Count from Django API
        const favoriteResponse = await fetch(
          "https://theni-tourism-byqj.onrender.com/api/favorites/",
          {
            headers: {
              Authorization: `Token ${token}`
            }
          }
        );

        if (!favoriteResponse.ok) {
          throw new Error("Failed to fetch favorites");
        }

        const favoriteData = await favoriteResponse.json();

        const favorites = Array.isArray(favoriteData)
          ? favoriteData
          : favoriteData.results || [];

        setFavoriteCount(
          Array.isArray(favoriteData)
            ? favoriteData.length
            : favoriteData.count ?? favorites.length
        );

        // Reviews Count from Django API
        // Existing Reviews logic - unchanged
        const reviewResponse = await fetch(
          "https://theni-tourism-byqj.onrender.com/api/reviews/"
        );

        if (!reviewResponse.ok) {
          throw new Error("Failed to fetch reviews");
        }

        const reviewData = await reviewResponse.json();

        const reviews = Array.isArray(reviewData)
          ? reviewData
          : reviewData.results || [];

        const totalReviews = Array.isArray(reviewData)
          ? reviewData.length
          : reviewData.count ?? reviews.length;

        setReviewCount(totalReviews);

        // Trips Count from Django API
        const tripResponse = await fetch(
          "https://theni-tourism-byqj.onrender.com/api/trips/",
          {
            headers: {
              Authorization: `Token ${token}`
            }
          }
        );

        if (!tripResponse.ok) {
          throw new Error("Failed to fetch trips");
        }

        const tripData = await tripResponse.json();

        const trips = Array.isArray(tripData)
          ? tripData
          : tripData.results || [];

        const totalTrips = Array.isArray(tripData)
          ? tripData.length
          : tripData.count ?? trips.length;

        setTripCount(totalTrips);

      } catch (error) {
        console.error("Dashboard count error:", error);
      }
    };

    updateDashboard();

    // Refresh counts when page gets focus
    window.addEventListener("focus", updateDashboard);
    window.addEventListener("storage", updateDashboard);
    window.addEventListener("tripsUpdated", updateDashboard);

    return () => {
      window.removeEventListener("focus", updateDashboard);
      window.removeEventListener("storage", updateDashboard);
      window.removeEventListener("tripsUpdated", updateDashboard);
    };

  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");

    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <div className="dashboard-page">

      <main className="dashboard-container">

        {/* Welcome Section */}
        <section className="dashboard-welcome">
          <div>
            <p>USER DASHBOARD</p>

            <h1>Welcome to Theni Tourism!</h1>

            <span>
              Explore beautiful destinations and plan your next trip.
            </span>
          </div>

          <Compass size={75} />
        </section>

        {/* Dashboard Statistics */}
        <section className="dashboard-stats">

          {/* Tourist Places */}
          <div className="dashboard-card">
            <MapPin />

            <h2>{placeCount}</h2>

            <p>Tourist Places</p>

            <Link to="/places">
              Explore Places
            </Link>
          </div>

          {/* Favorites */}
          <div className="dashboard-card">
            <Heart />

            <h2>{favoriteCount}</h2>

            <p>My Favorites</p>

            <Link to="/favorites">
              Saved Places
            </Link>
          </div>

          {/* Reviews - unchanged */}
          <div className="dashboard-card">
            <Star />

            <h2>{reviewCount}</h2>

            <p>My Reviews</p>

            <Link to="/reviews">
              Your Reviews
            </Link>
          </div>

          {/* Trips */}
          <div className="dashboard-card">
            <CalendarDays />

            <h2>{tripCount}</h2>

            <p>My Trips</p>

            <Link to="/trip-planner">
              Planned Trips
            </Link>
          </div>

        </section>

        {/* Explore Section */}
        <section className="dashboard-explore">

          <h2>Explore Theni</h2>

          <p>
            Discover waterfalls, mountains, dams and beautiful places.
          </p>

          <Link to="/places" className="explore-btn">
            Explore Tourist Places
          </Link>

        </section>

        {/* Logout Button */}
        <button
          type="button"
          onClick={handleLogout}
          className="logout-btn"
        >
          Logout
        </button>

      </main>

    </div>
  );
}

export default Dashboard;
