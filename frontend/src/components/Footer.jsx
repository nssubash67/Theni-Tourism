
import React from "react";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div>
          <h2><MapPin size={22} /> Theni Tourism</h2>
          <p>Explore the beauty of Theni and nearby destinations.</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/places">Tourist Places</Link>
          <Link to="/trip-planner">Trip Planner</Link>
          <Link to="/reviews">Reviews</Link>
        </div>

        <div>
          <h3>Explore</h3>
          <Link to="/favorites">Favorites</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/login">Login</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Theni Tourism. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
