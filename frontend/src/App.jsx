import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Places from "./pages/Places";
import PlaceDetails from "./pages/PlaceDetails";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Favorites from "./pages/Favorites";
import Reviews from "./pages/Reviews";
import TripPlanner from "./pages/TripPlanner";
import AdminDashboard from "./pages/AdminDashboard";
import AddPlace from "./pages/AddPlace";
import EditPlace from "./pages/EditPlace";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/places" element={<Places />} />
          <Route path="/places/:id" element={<PlaceDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/trip-planner" element={<TripPlanner />} />
          <Route path="/admin-dashboard" element={<ProtectedRoute adminOnly={true}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/places/add" element={<AddPlace />} />
          <Route path="/admin/places/edit/:id" element={<EditPlace />} />
        </Routes>
      <Footer />  
    </BrowserRouter>
  );
}

export default App;