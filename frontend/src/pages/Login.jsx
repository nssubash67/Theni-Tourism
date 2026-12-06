
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MapPin, Mail, Lock, User } from "lucide-react";
import "./Login.css";

function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    const endpoint = isRegister
      ? "register/"
      : "login/";

    const requestData = isRegister
      ? {
          full_name: fullName,
          email: email,
          password: password
        }
      : {
          email: email,
          password: password
        };

    try {
      const response = await fetch(
        `https://theni-tourism-byqj.onrender.com/api/${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(requestData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        const errorMessage =
          data.error ||
          data.email?.[0] ||
          data.password?.[0] ||
          data.full_name?.[0] ||
          "Something went wrong. Please try again.";

        throw new Error(errorMessage);
      }

      if (isRegister) {
        setSuccess("Registration successful! Please login.");

        setIsRegister(false);
        setFullName("");
        setPassword("");
      } else {
        localStorage.setItem("authToken", data.token);
        localStorage.setItem(
          "user",
          JSON.stringify(data.user)
        );

        setSuccess("Login successful!");
        if (data.user.is_staff || data.user.is_superuser) {
          navigate("/admin-dashboard");
        } else {
          navigate("/dashboard");
        }
      }
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to Django server. Please start the backend."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <Link to="/" className="login-logo">
          <MapPin size={28} />
          <span>Theni Tourism</span>
        </Link>

        <h2>
          {isRegister ? "Create Account" : "Welcome Back!"}
        </h2>

        <p className="login-subtitle">
          {isRegister
            ? "Register to explore beautiful places"
            : "Login to continue your journey"}
        </p>

        {error && (
          <p style={{ color: "red", marginBottom: "12px" }}>
            {error}
          </p>
        )}

        {success && (
          <p style={{ color: "green", marginBottom: "12px" }}>
            {success}
          </p>
        )}

        <form onSubmit={handleSubmit}>

          {isRegister && (
            <div className="login-input">
              <User size={19} />
              <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="login-input">
            <Mail size={19} />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="login-input">
            <Lock size={19} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength="6"
              required
            />
          </div>

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isRegister
              ? "Register Now"
              : "Login"}
          </button>

        </form>

        <p className="register-text">
          {isRegister
            ? "Already have an account?"
            : "Don't have an account?"}

          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
              setSuccess("");
            }}
          >
            {isRegister ? "Login" : "Register"}
          </button>
        </p>

        <Link to="/places" className="explore-link">
          Explore Tourist Places
        </Link>

      </div>
    </div>
  );
}

export default Login;
