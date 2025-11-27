import React from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#222",
        color: "#fff",
        padding: "40px 20px",
        marginTop: "40px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "30px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* 🔹 ABOUT COMPANY */}
        <div style={{ flex: "1", minWidth: "250px" }}>
          <h2 style={{ color: "#53b018", marginBottom: "10px" }}>Shiwansh Solutions</h2>
          <p style={{ lineHeight: "1.6", opacity: "0.8" }}>
            We deliver modern SaaS platforms, automation systems, AI tools, and 
            ready-to-launch e-commerce setups to empower businesses globally.
          </p>
        </div>

        {/* 🔹 SERVICES SECTION */}
        <div style={{ flex: "1", minWidth: "200px" }}>
          <h3 style={{ marginBottom: "10px" }}>Services</h3>
          <ul style={{ listStyle: "none", padding: 0, lineHeight: "1.8" }}>
            <li>AI Tools</li>
            <li>Automation Systems</li>
            <li>E-Commerce Platforms</li>
            <li>Digital Marketing</li>
          </ul>
        </div>

        {/* 🔹 QUICK LINKS */}
        <div style={{ flex: "1", minWidth: "200px" }}>
          <h3 style={{ marginBottom: "10px" }}>Quick Links</h3>
          <ul style={{ listStyle: "none", padding: 0, lineHeight: "1.8" }}>
            <li><a href="/" style={linkStyle}>Home</a></li>
            <li><a href="/about" style={linkStyle}>About</a></li>
            <li><a href="/news" style={linkStyle}>News</a></li>
            <li><a href="/contact" style={linkStyle}>Contact</a></li>
          </ul>
        </div>

        {/* 🔹 CONTACT INFO */}
        <div style={{ flex: "1", minWidth: "250px" }}>
          <h3 style={{ marginBottom: "10px" }}>Contact Info</h3>

          <p style={infoStyle}>
            <FaPhone /> +91 9876543210
          </p>
          <br></br>
          <p style={infoStyle}>
            <FaEnvelope /> support@shiwansh.com
          </p>
          <br></br>
          <p style={infoStyle}>
            <FaMapMarkerAlt /> New Delhi, India
          </p>

          {/* 🔹 SOCIAL ICONS */}
          <div style={{ display: "flex", gap: "15px", marginTop: "15px" }}>
            <FaFacebook size={22} style={{ cursor: "pointer" }} />
            <FaInstagram size={22} style={{ cursor: "pointer" }} />
            <FaLinkedin size={22} style={{ cursor: "pointer" }} />
          </div>
        </div>
      </div>

      <hr style={{ margin: "20px 0", opacity: 0.2 }} />

      {/* COPYRIGHT */}
      <p style={{ textAlign: "center", opacity: "0.7" }}>
        © {new Date().getFullYear()} Shiwansh Solutions. All rights reserved.
      </p>
      <br></br>
      <p style={{textAlign:"center",opacity: "0.7"}}>Developed by Prashant Chauhan</p>
    </footer>
  );
}

const linkStyle = {
  color: "#ccc",
  textDecoration: "none",
};

const infoStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  opacity: 0.8,
};


