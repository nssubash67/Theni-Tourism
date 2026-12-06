
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Star,
  Trash2,
  ArrowLeft,
  MessageSquare
} from "lucide-react";
import "./Reviews.css";

const API_URL = "https://theni-tourism-byqj.onrender.com/api/reviews/";

function Reviews() {
  const [reviews, setReviews] = useState([]);

  const [name, setName] = useState("");
  const [place, setPlace] = useState("Suruli Falls");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Fetch Reviews from MySQL API
  const fetchReviews = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to load reviews");
      }

      const data = await response.json();

      setReviews(
        Array.isArray(data) ? data : data.results || []
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // Submit Review to MySQL
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          place,
          rating: Number(rating),
          comment
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          JSON.stringify(data)
        );
      }

      setReviews((previous) => [data, ...previous]);

      setName("");
      setComment("");
      setRating(5);

      alert("Review saved successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // Delete Review from MySQL
  const deleteReview = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `${API_URL}${id}/`,
        {
          method: "DELETE"
        }
      );

      if (!response.ok) {
        throw new Error("Unable to delete review");
      }

      setReviews((previous) =>
        previous.filter((review) => review.id !== id)
      );

      alert("Review deleted successfully!");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="reviews-page">
      <header className="reviews-header">
        <Link to="/dashboard" className="reviews-back">
          <ArrowLeft size={18} /> Dashboard
        </Link>

        <h2>
          <MessageSquare /> Tourist Reviews
        </h2>
      </header>

      <main className="reviews-container">
        <h1>Share Your Experience</h1>

        <p>
          Write your feedback about tourist places in Theni.
        </p>

        {error && (
          <p className="admin-error">{error}</p>
        )}

        <form
          className="review-form"
          onSubmit={handleSubmit}
        >
          <label>Your Name</label>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Select Tourist Place</label>

          <select
            value={place}
            onChange={(e) => setPlace(e.target.value)}
          >
            <option>Suruli Falls</option>
            <option>Meghamalai</option>
            <option>Vaigai Dam</option>
            <option>Kurangani</option>
            <option>Kumbakkarai Falls</option>
            <option>Veerapandi River</option>
            <option>Chinna Suruli Falls</option>
            <option>Sothuparai Dam</option>
            <option>Ellapatti River</option>
            <option>Bodi Mettu</option>
            <option>Thekkady</option>
            <option>Kodaikanal</option>
          </select>

          <label>Your Rating</label>

          <div className="rating-select">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                type="button"
                key={value}
                className={
                  value <= rating ? "active-star" : ""
                }
                onClick={() => setRating(value)}
              >
                <Star
                  size={25}
                  fill="currentColor"
                />
              </button>
            ))}
          </div>

          <label>Your Review</label>

          <textarea
            placeholder="Write your experience..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows="4"
            required
          />

          <button
            type="submit"
            className="submit-review"
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Submit Review"}
          </button>
        </form>

        <section className="reviews-list">
          <h2>
            Customer Reviews ({reviews.length})
          </h2>

          {loading ? (
            <p>Loading reviews...</p>
          ) : reviews.length === 0 ? (
            <p className="no-reviews">
              No reviews yet. Be the first to review!
            </p>
          ) : (
            reviews.map((review) => (
              <div
                className="review-card"
                key={review.id}
              >
                <div className="review-top">
                  <div>
                    <h3>{review.name}</h3>

                    <p>
                      {review.place} •{" "}
                      {review.date
                        ? new Date(
                            review.date
                          ).toLocaleDateString()
                        : ""}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteReview(review.id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="review-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={17}
                      fill={
                        star <= review.rating
                          ? "gold"
                          : "none"
                      }
                      color={
                        star <= review.rating
                          ? "gold"
                          : "#aaa"
                      }
                    />
                  ))}
                </div>

                <p>{review.comment}</p>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default Reviews;
