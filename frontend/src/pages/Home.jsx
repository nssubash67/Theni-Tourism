
import React, { useEffect, useState } from "react";
import {
  Search, Mountain, Droplets, Landmark,
  Trees, Tent, Camera, MapPin, Star, ArrowRight
} from "lucide-react";
import "../App.css";
import { Link } from "react-router-dom";

const categories = [
  { name: "Waterfalls", icon: Droplets, color: "blue" },
  { name: "Hills", icon: Mountain, color: "green" },
  { name: "Dams", icon: Landmark, color: "blue" },
  { name: "Nature", icon: Trees, color: "green" },
  { name: "Temples", icon: Landmark, color: "orange" },
  { name: "Trekking", icon: Tent, color: "purple" },
  { name: "View Points", icon: Camera, color: "pink" }
];

// Temporary category matching based on place names.
// Your current Django model does not have a category field.
const categoryKeywords = {
  Waterfalls: ["falls"],
  Hills: ["meghamalai", "kurangani", "bodi mettu", "kodaikanal"],
  Dams: ["dam"],
  Nature: [
    "river", "falls", "meghamalai",
    "periyakulam", "thekkady", "kodaikanal"
  ],
  Temples: ["temple"],
  Trekking: ["kurangani", "meghamalai", "bodi mettu"],
  "View Points": [
    "meghamalai", "bodi mettu", "kodaikanal",
    "vaigai dam", "sothuparai dam"
  ]
};

function Home() {
  const [places, setPlaces] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch tourist places from Django API
  useEffect(() => {
    fetch("https://theni-tourism-byqj.onrender.com/api/places/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load tourist places");
        }
        return response.json();
      })
      .then((data) => {
        const records = Array.isArray(data) ? data : data.results || [];
        setPlaces(records);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load places. Please check the Django server.");
        setLoading(false);
      });
  }, []);

  // Search and category filtering
  const filteredPlaces = places.filter((place) => {
    const searchMatch =
      (place.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (place.location || "").toLowerCase().includes(search.toLowerCase());

    const keywords = categoryKeywords[selectedCategory] || [];

    const categoryMatch =
      !selectedCategory ||
      keywords.some((word) =>
        (place.name || "").toLowerCase().includes(word)
      );

    return searchMatch && categoryMatch;
  });

  const handleSearch = () => {
    setSearch(searchInput.trim());
    setSelectedCategory("");

    document.getElementById("places")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const handleCategory = (categoryName) => {
    setSelectedCategory(
      selectedCategory === categoryName ? "" : categoryName
    );
    setSearch("");
    setSearchInput("");

    setTimeout(() => {
      document.getElementById("places")?.scrollIntoView({
        behavior: "smooth"
      });
    }, 100);
  };

  return (
    <div className="website">

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="subtitle">
            Explore the Natural Beauty of
          </p>

          <h1>THENI</h1>

          <p className="description">
            Discover amazing places, plan your trip
            <br />
            and create unforgettable memories.
          </p>

          <div className="search-box">
            <Search size={23} />

            <input
              type="text"
              placeholder="Search tourist places..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
            />

            <button onClick={handleSearch}>
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories" id="categories">
        {categories.map((item) => {
          const Icon = item.icon;

          return (
            <div
              className="category"
              key={item.name}
              onClick={() => handleCategory(item.name)}
              role="button"
              tabIndex={0}
              aria-pressed={selectedCategory === item.name}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleCategory(item.name);
                }
              }}
              style={{
                cursor: "pointer",
                opacity:
                  selectedCategory && selectedCategory !== item.name
                    ? 0.55
                    : 1
              }}
            >
              <div className={`category-icon ${item.color}`}>
                <Icon size={30} />
              </div>
              <h3>{item.name}</h3>
            </div>
          );
        })}
      </section>

      {/* Popular Places */}
      <section className="popular-section" id="places">

        <div className="section-heading">
          <h2>
            {selectedCategory || (search ? "Search Results" : "Popular Places")}
          </h2>

          <Link to="/places">
            View All <ArrowRight size={18} />
          </Link>
        </div>

        {selectedCategory && (
          <button
            className="details-btn"
            onClick={() => setSelectedCategory("")}
          >
            Show All Categories
          </button>
        )}

        {loading && <p>Loading tourist places...</p>}

        {error && <p className="no-results">{error}</p>}

        {!loading && !error && (
          <>
            <div className="places-grid">
              {filteredPlaces.map((place) => (
                <div className="place-card" key={place.id}>

                  <img
                    src={
                      place.image ||
                      "https://placehold.co/700x450?text=Theni+Tourism"
                    }
                    alt={place.name}
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://placehold.co/700x450?text=Theni+Tourism";
                    }}
                  />

                  <div className="place-info">
                    <h3>{place.name}</h3>

                    <span className="tag">
                      {selectedCategory || "Tourist Place"}
                    </span>

                    <p>
                      <MapPin size={16} />
                      {place.location}
                    </p>

                    <p>
                      Entry Fee: ₹{place.entry_fee ?? "Not available"}
                    </p>

                    <Link
                      to={`/places/${place.id}`}
                      className="details-btn"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {filteredPlaces.length === 0 && (
              <p className="no-results">
                No tourist places found. Try another search.
              </p>
            )}
          </>
        )}
      </section>
    </div>
  );
}

export default Home;
