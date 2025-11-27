import React, { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Header() {
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Logged in!");
    setShowLogin(false);
    setEmail("");
    setPassword("");
  };

  return (
    <>
      {/* HEADER */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "15px 30px",
          background: "#222",
          color: "white",
        }}
      >
        <h2 style={{ margin: 0 }}>Shiwansh Solutions</h2>

        {/* NAV LINKS */}
        <nav style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <NavLink
            to="/"
            style={({ isActive }) => ({
              color: isActive ? "#53b018" : "white",
              textDecoration: isActive ? "underline" : "none",
            })}
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            style={({ isActive }) => ({
              color: isActive ? "#53b018" : "white",
              textDecoration: isActive ? "underline" : "none",
            })}
          >
            About
          </NavLink>

          <NavLink
            to="/news"
            style={({ isActive }) => ({
              color: isActive ? "#53b018" : "white",
              textDecoration: isActive ? "underline" : "none",
            })}
          >
            News
          </NavLink>

          <NavLink
            to="/contact"
            style={({ isActive }) => ({
              color: isActive ? "#53b018" : "white",
              textDecoration: isActive ? "underline" : "none",
            })}
          >
            Contact
          </NavLink>

          {/* LOGIN BUTTON */}
          <button
            onClick={() => setShowLogin(true)}
            style={{
              color: "#53b018",
              background: "transparent",
              border: "1px solid white",
              padding: "6px 15px",
              borderRadius: "6px",
              cursor: "pointer",
              marginLeft: "10px",
            }}
          >
            Login
          </button>
        </nav>
      </header>

      {/* LOGIN POPUP MODAL */}
      {showLogin && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 2000,
          }}
        >
          <div
            style={{
              width: "350px",
              padding: "25px",
              background: "white",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "10px",
                  margin: "10px 0",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              />

              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "10px",
                  margin: "10px 0",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              />

              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "10px",
                  background: "#53b018",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  marginTop: "10px",
                }}
              >
                Login
              </button>

              <button
                type="button"
                onClick={() => setShowLogin(false)}
                style={{
                  marginTop: "10px",
                  width: "100%",
                  padding: "10px",
                  background: "#ccc",
                  color: "black",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}












