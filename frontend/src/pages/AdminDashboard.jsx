
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Users,
  Star,
  CalendarDays,
  Plus,
  LayoutDashboard,
  RefreshCw,
  Trash2,
  Pencil
} from "lucide-react";
import "./AdminDashboard.css";

const API = "https://theni-tourism-byqj.onrender.com/api/";

function AdminDashboard() {
  const [places, setPlaces] = useState([]);
  const [trips, setTrips] = useState([]);

  const [userCount, setUserCount] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const [tripCount, setTripCount] = useState(0);

  const [loading, setLoading] = useState(true);
  const [tripLoading, setTripLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Tourist Places
  const fetchPlaces = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API}places/`);

      if (!response.ok) {
        throw new Error("Unable to load tourist places");
      }

      const data = await response.json();

      const placeList = Array.isArray(data)
        ? data
        : data.results || [];

      setPlaces(placeList);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch Registered Users
  const fetchUserCount = async () => {
    try {
      const response = await fetch(`${API}users/count/`);

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();
      setUserCount(data.total_users);

    } catch (error) {
      console.error("User count error:", error);
    }
  };

  // Fetch Reviews
  const fetchReviewCount = async () => {
    try {
      const response = await fetch(`${API}reviews/`);

      if (!response.ok) {
        throw new Error("Failed to fetch reviews");
      }

      const data = await response.json();

      const total = Array.isArray(data)
        ? data.length
        : data.count ?? data.results?.length ?? 0;

      setReviewCount(total);

    } catch (error) {
      console.error("Review count error:", error);
    }
  };

  // Fetch Trips from MySQL
 
const fetchTrips = async () => {
  try {
    setTripLoading(true);

    const token = localStorage.getItem("authToken");

    const response = await fetch(`${API}trips/`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch trips");
    }

    const data = await response.json();

    const tripList = Array.isArray(data)
      ? data
      : data.results || [];

    const total = Array.isArray(data)
      ? data.length
      : data.count ?? tripList.length;

    setTrips(tripList);
    setTripCount(total);

  } catch (error) {
    console.error("Trip fetch error:", error);
  } finally {
    setTripLoading(false);
  }
};


  // Load Dashboard Data
  const loadDashboard = () => {
    fetchPlaces();
    fetchUserCount();
    fetchReviewCount();
    fetchTrips();
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  // Delete Trip from MySQL
  
const deleteTrip = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this trip?"
  );

  if (!confirmDelete) return;

  try {
    const token = localStorage.getItem("authToken");

    const response = await fetch(`${API}trips/${id}/`, {
      method: "DELETE",
      headers: {
        Authorization: `Token ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Unable to delete trip");
    }

    setTrips((previous) =>
      previous.filter((trip) => trip.id !== id)
    );

    setTripCount((previous) => Math.max(0, previous - 1));

    window.dispatchEvent(new Event("tripsUpdated"));

    alert("Trip deleted successfully!");

  } catch (error) {
    console.error("Delete trip error:", error);
    alert("Unable to delete trip. Please try again.");
  }
};



// Delete Tourist Place
const deletePlace = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this tourist place?"
  );

  if (!confirmDelete) return;

  try {
    const response = await fetch(`${API}places/${id}/`, {
      method: "DELETE",
      headers: {
        "Authorization": `Token ${localStorage.getItem("authToken")}`
      }
    });

    if (!response.ok) {
      throw new Error("Unable to delete place");
    }

    setPlaces((previous) =>
      previous.filter((place) => place.id !== id)
    );

    alert("Tourist place deleted successfully!");

  } catch (error) {
    console.error("Delete place error:", error);
    alert("Unable to delete place. Please try again.");
  }
};

  // Dashboard Statistics
  const stats = [
    {
      title: "Total Places",
      count: places.length,
      icon: <MapPin />
    },
    {
      title: "Registered Users",
      count: userCount,
      icon: <Users />
    },
    {
      title: "Total Reviews",
      count: reviewCount,
      icon: <Star />
    },
    {
      title: "Planned Trips",
      count: tripCount,
      icon: <CalendarDays />
    }
  ];

  return (
    <div className="admin-dashboard">

      {/* Sidebar */}
      <aside className="admin-sidebar">
        <h2>Theni Tourism</h2>
        <p>ADMIN PANEL</p>

        <Link to="/admin-dashboard">
          <LayoutDashboard size={19} />
          Dashboard
        </Link>

        <Link to="/places">
          <MapPin size={19} />
          Tourist Places
        </Link>

        <Link to="/dashboard">
          <Users size={19} />
          User Dashboard
        </Link>
      </aside>

      {/* Main Content */}
      <main className="admin-main">

        {/* Header */}
        <header className="admin-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage your Theni Tourism website</p>
          </div>

          <button
            type="button"
            onClick={loadDashboard}
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </header>

        {/* Statistics */}
        <section className="admin-stats">
          {stats.map((item, index) => (
            <div className="admin-stat-card" key={index}>
              <div className="admin-stat-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>
              <h2>{item.count}</h2>
            </div>
          ))}
        </section>

        {/* Tourist Places Table */}
        <section className="admin-places">
          <div className="admin-section-header">
            <div>
              <h2>Tourist Places</h2>
              <p>Manage tourist destinations</p>
            </div>

            <Link to="/admin/places/add">
              <Plus size={18} />
              Add New Place
            </Link>
          </div>

          {loading && <p>Loading places...</p>}

          {error && (
            <p className="admin-error">{error}</p>
          )}

          {!loading && !error && (
            <div className="admin-table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Place Name</th>
                    <th>Location</th>
                    <th>Entry Fee</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {places.map((place) => (
                    <tr key={place.id}>
                      <td>{place.id}</td>
                      <td>{place.name}</td>
                      <td>{place.location}</td>
                      <td>₹{place.entry_fee}</td>
                      <td>
                        <Link
                          to={`/admin/places/edit/${place.id}`}
                          className="admin-edit-btn"
                        >
                          <Pencil size={16} />
                          Edit
                        </Link>
                        <button
                          type="button"
                          className="admin-delete-btn"
                          onClick={() => deletePlace(place.id)}
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {places.length === 0 && (
                <p>No tourist places found.</p>
              )}
            </div>
          )}
        </section>

        {/* Planned Trips Table */}
        <section className="admin-places admin-trips-section">

          <div className="admin-section-header">
            <div>
              <h2>Planned Trips</h2>
              <p>View and manage customer trip plans</p>
            </div>

            <span>
              Total Trips: {tripCount}
            </span>
          </div>

          {tripLoading ? (
            <p>Loading trips...</p>
          ) : (
            <div className="admin-table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Tourist Place</th>
                    <th>Travel Date</th>
                    <th>Days</th>
                    <th>Persons</th>
                    <th>Total Budget</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {trips.map((trip) => (
                    <tr key={trip.id}>
                      <td>{trip.id}</td>
                      <td>{trip.place}</td>
                      <td>{trip.date}</td>
                      <td>{trip.days}</td>
                      <td>{trip.persons}</td>
                      <td>
                        ₹{Number(trip.budget).toLocaleString("en-IN")}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="admin-delete-btn"
                          onClick={() => deleteTrip(trip.id)}
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {trips.length === 0 && (
                <p>No planned trips found.</p>
              )}
            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default AdminDashboard;
