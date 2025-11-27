import React from "react";
import { FaChartLine, FaCogs, FaUsersCog, FaStore, FaMobileAlt, FaCloud } from "react-icons/fa";
import { FaUserFriends, FaUserTie, FaProjectDiagram } from "react-icons/fa";

const cardStyle = {
  background: "#ffffff",
  padding: "20px",
  borderRadius: "12px",
  textAlign: "center",
  boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
  transition: "0.3s",
  fontWeight: "500",
  cursor: "pointer",
};

// HOVER EFFECT (Shadow + scale)
const cardHover = {
  transform: "scale(1.05)",
  boxShadow: "0px 6px 16px rgba(0,0,0,0.15)",
};

const statCard = {
  flex: 1,
  background: "linear-gradient(135deg, #8e9dff, #c7d5ff)",
  padding: "25px",
  borderRadius: "16px",
  textAlign: "center",
  boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
  minHeight: "120px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
};

function About() {
  return (
    <div style={{ padding: "20px", backgroundColor: "#fffaf0" }}>

      <h1 style={{ textAlign: "center",color:"#4b0082", marginBottom: "20px" }}>About Our Company</h1>

      <p
        style={{
          fontSize: "1.1rem",
          lineHeight: "1.6",
          maxWidth: "900px",
          margin: "0 auto 40px auto",
        }}
      >
        We are a fast-growing tech company delivering modern digital solutions
        including SaaS platforms, automation tools, and ready-to-use e-commerce systems.
        At Shiwansh Solutions, we focus on innovation, speed, and efficiency to help
        businesses grow using powerful technology.
        <br /><br />
        We specialize in text-to-image AI tools, image-to-video platforms, and
        e-commerce SaaS solutions where businesses can add products and instantly
        start receiving orders. As a product-based, well-established leader in the tech industry, we empower businesses worldwide with scalable, high-performance digital solutions tailored to their unique needs. Our mission is to deliver transformative technology that fuels growth, streamlines operations, and elevates success.
      </p>

      {/* TOOL CARDS */}
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Our Tools & Features</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "15px",
          maxWidth: "800px",
          margin: "0 auto",
        }}
      >
       {[
  { icon: <FaChartLine size={28} />, title: "Analytics Tool", text: "Track business performance easily." },
  { icon: <FaCogs size={28} />, title: "Automation System", text: "Automate daily workflows smoothly as per desires." },
  { icon: <FaUsersCog size={28} />, title: "Customer Dashboard", text: "Manage users in one place without delays." },
  { icon: <FaStore size={28} />, title: "E-Commerce Platforms", text: "Add products & start selling to your demands." },
  { icon: <FaMobileAlt size={28} />, title: "Responsive Design", text: "Works on all devices smoothly and efficiently." },
  { icon: <FaCloud size={28} />, title: "Cloud Storage", text: "Secure & reliable data storage facility." },
].map((tool, index) => (
  <div
    key={index}
    style={{
      ...cardStyle,
      transition: "all 0.3s ease",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-6px) scale(1.05)";
      e.currentTarget.style.boxShadow = "0px 8px 20px rgba(0,0,0,0.15)";
      e.currentTarget.style.background = "#f7f7ff";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0px) scale(1)";
      e.currentTarget.style.boxShadow = "0px 4px 12px rgba(0,0,0,0.1)";
      e.currentTarget.style.background = "#ffffff";
    }}
  >
    <div style={{ marginBottom: "10px" }}>{tool.icon}</div>
    <h4 style={{ marginBottom: "8px" }}>{tool.title}</h4>
    <p style={{ fontSize: "0.9rem", opacity: 0.8 }}>{tool.text}</p>
  </div>
))}

      </div>

      {/* STATS SECTION */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "40px",
        }}
      >
        {[
          { number: "50+", label: "Clients", icon: <FaUserFriends size={30} /> },
          { number: "20+", label: "Team Members", icon: <FaUserTie size={30} /> },
          { number: "100+", label: "Projects", icon: <FaProjectDiagram size={30} /> },
        ].map((stat, i) => (
          <div key={i} style={statCard}>
            <div>{stat.icon}</div>
            <h2 style={{ margin: "10px 0 0 0" }}>{stat.number}</h2>
            <p style={{ marginTop: "5px" }}>{stat.label}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default About;













