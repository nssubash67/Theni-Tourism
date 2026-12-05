
import React from "react";
import { Link, NavLink } from "react-router-dom";
import { MapPin } from "lucide-react";
import "./Navbar.css";

function Navbar() {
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
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/login" className="nav-login">
          Login
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
