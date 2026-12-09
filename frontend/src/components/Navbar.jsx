
import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { MapPin } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("authToken"))
  );

  useEffect(() => {
    setIsLoggedIn(Boolean(localStorage.getItem("authToken")));
  }, [location.pathname]);

  const handleLogout = async () => {
    const token = localStorage.getItem("authToken");

    try {
      if (token) {
        await fetch(
          "https://theni-tourism-byqj.onrender.com/api/logout/",
          {
            method: "POST",
            headers: {
              Authorization: `Token ${token}`
            }
          }
        );
      }
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      localStorage.removeItem("authToken");
      localStorage.removeItem("user");

      setIsLoggedIn(false);
      alert("Logout successful!");
      navigate("/");
    }
  };

  return (
    <nav className="main-navbar">
      <Link to="/" className="nav-logo">
        <MapPin size={28} />
        <span>Theni Tourism</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/places">Places</NavLink>
        <NavLink to="/trip-planner">Trip Planner</NavLink>
        <NavLink to="/favorites">Favorites</NavLink>
        <NavLink to="/reviews">Reviews</NavLink>

        {isLoggedIn && (
          <NavLink to="/dashboard">Dashboard</NavLink>
        )}

        {isLoggedIn ? (
          <button
            type="button"
            className="nav-logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        ) : (
          <NavLink to="/login" className="nav-login">
            Login
          </NavLink>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
