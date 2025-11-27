import React from "react";
import heroImage from "../assets/imz.jpeg";
import card1Image from "../assets/stockpic.jpg";
import card2Image from "../assets/web imagwe.jpg";
import card3Image from "../assets/Website img.jpg";
import card4Image from "../assets/247.jpg";
import { CgEnter } from "react-icons/cg";

// Online project images
const project1 = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80";
const project2 = "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80";
const project3 = "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80";
const project4 = "https://images.unsplash.com/photo-1506765515384-028b60a970df?auto=format&fit=crop&w=1400&q=80";

function Home() {
  const cardStyle = {
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    flex: "1 1 250px",
    maxWidth: "300px",
    textAlign: "center",
    overflow: "hidden",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer",
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = "scale(1.05)";
    e.currentTarget.style.boxShadow = "0 8px 16px rgba(0,0,0,0.2)";
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
  };

  return (
    <div>
      {/* HERO SECTION */}
      <div
        style={{
          height: "80vh",
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          textAlign: "center",
          padding: "0 20px",
          color: "#fff",
          textShadow: "1px 1px 4px rgba(0,0,0,0.7)",
        }}
      >
        <h1 style={{ fontSize: "55px", marginTop: "10px" }}>
          Welcome to My React App!
        </h1>
        <p style={{ fontSize: "1.2rem", marginTop: "10px" }}>
          This is the home page with a beautiful hero section.
        </p>
      </div>

    
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          padding: "50px 20px",
          flexWrap: "wrap",
          gap: "20px",
          background: "#f5f5f5",
        }}
      >
        <div style={cardStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
          <img src={card1Image} alt="Performance" style={{ width: "100%", height: "150px", objectFit: "cover" }} />
          <h3 style={{ padding: "10px 0" }}>Fast Performance</h3>
          <p style={{ padding: "0 10px 20px" }}>Our website is optimized for speed.</p>
        </div>

        <div style={cardStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
          <img src={card2Image} alt="Responsive" style={{ width: "100%", height: "150px", objectFit: "cover" }} />
          <h3 style={{ padding: "10px 0" }}>Responsive Design</h3>
          <p style={{ padding: "0 10px 20px" }}>Looks great on all devices.</p>
        </div>

        <div style={cardStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
          <img src={card3Image} alt="Navigation" style={{ width: "100%", height: "150px", objectFit: "cover" }} />
          <h3 style={{ padding: "10px 0" }}>Easy Navigation</h3>
          <p style={{ padding: "0 10px 20px" }}>Simple and clean layout.</p>
        </div>

        <div style={cardStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
          <img src={card4Image} alt="Support" style={{ width: "100%", height: "150px", objectFit: "cover" }} />
          <h3 style={{ padding: "10px 0" }}>24/7 Support</h3>
          <p style={{ padding: "0 10px 20px" }}>We are here to help anytime.</p>
        </div>
      </div>

      {/* PROJECT SHOWCASE — updated with LIVE BUTTON */}
      <div style={{ padding: "60px 20px", background: "#ffffff" }}>
        <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#4b0082" }}>
          Project Showcase
        </h1>
        <p style={{ textAlign: "Center", marginBottom: "40px", fontSize:"20px" }}>
          —Showcasing our expertise in software development and website Development—
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "40px",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          {/* --- PROJECT CARD TEMPLATE WITH LIVE BUTTON --- */}
          {[ 
            { img: project1, name: "E-commerce Web App", desc: "Modern shopping interface." },
            { img: project2, name: "Personal Portfolio", desc: "Clean and minimal design." },
            { img: project3, name: "News App", desc: "Real-time categorized news." },
            { img: project4, name: "Business Landing Page", desc: "Professional high-conversion layout." }
          ].map((p, i) => (
            <div
              key={i}
              style={{
                background: "#fff",
                borderRadius: "15px",
                overflow: "hidden",
                position: "relative",
                boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
                transition: "transform 0.3s, box-shadow 0.3s",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.04)";
                e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.25)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.15)";
              }}
            >
              {/* LIVE BUTTON (TOP RIGHT) */}
              <button
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "10px",
                  background: "#5437beff",
                  color: "#fff",
                  border: "none",
                  padding: "5px 12px",
                  borderRadius: "5px",
                  fontSize: "12px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                LIVE
              </button>

              <img src={p.img} alt="Project" style={{ width: "100%", height: "320px", objectFit: "cover" }} />

              <div style={{ padding: "20px" }}>
                <h3 style={{ margin: 0 }}>{p.name}</h3>
                <p style={{ marginTop: "8px", color: "#555" }}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SERVICES SECTION (ADD ABOVE CONSULTATION) */}
<div
  style={{
    padding: "70px 20px",
    background: "#f8f9ff",
    textAlign: "center",
  }}
>
  <h1
    style={{
      fontSize: "40px",
      marginBottom: "10px",
      color: "#4b0082",
      fontWeight: "700",
    }}
  >
    Our Services
  </h1>

  <p
    style={{
      fontSize: "18px",
      color: "#555",
      marginBottom: "50px",
    }}
  >
    We provide high-quality modern solutions to boost your digital presence.
  </p>

  {/* SERVICES GRID */}
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: "30px",
      maxWidth: "1200px",
      margin: "0 auto",
    }}
  >
    {[
      {
        title: "Website Development",
        desc: "Custom, fast, SEO-ready websites tailored to your business.",
        icon: "🌐",
      },
      {
        title: "UI/UX Design",
        desc: "Beautiful user interfaces that convert and engage users.",
        icon: "🎨",
      },
      {
        title: "React App Development",
        desc: "High-performance frontend applications using React.js.",
        icon: "⚛️",
      },
      {
        title: "Mobile App UI (React Native)",
        desc: "Modern cross-platform mobile app designs.",
        icon: "📱",
      },
      {
        title: "SEO Optimization",
        desc: "Rank higher on Google with improved site performance.",
        icon: "🚀",
      },
      {
        title: "Portfolio / Business Landing Pages",
        desc: "Professional and modern landing pages to boost conversions.",
        icon: "💼",
      },

       {
        title: "Backend Development",
        desc: "Node.js + Express APIs, secure authentication, database setup.",
        icon: "🛠️",
      },
      {
        title: "Maintenance & Support",
        desc: "Bug fixes, updates, performance boosts, and long-term support.",
        icon: "🧰",
      },
    ].map((service, i) => (
      <div
        key={i}
        style={{
          background: "#e3d4d4ff",
          color:"lightblue",
          borderRadius: "15px",
          padding: "30px 25px",
          boxShadow: "0 5px 20px rgba(98, 255, 66, 0.12)",
          textAlign: "center",
          transition: "0.3s",
          cursor: "pointer",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-8px)";
          e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.20)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 5px 20px rgba(0,0,0,0.12)";
        }}
      >
        <div style={{ fontSize: "45px" }}>{service.icon}</div>
        <h3 style={{ marginTop: "15px", fontSize: "22px", color: "#7b5198ff",fontWeight:"100px"}}>
          {service.title}
        </h3>
        <p style={{ marginTop: "10px", fontSize: "15px", color: "#555" }}>
          {service.desc}
        </p>
      </div>
    ))}
  </div>
</div>


      {/* CONSULTATION SECTION */}
<div
  style={{
    background: "#6610f2",
    color: "white",
    padding: "60px 20px",
    textAlign: "center",
  }}
>
  <h1 style={{ fontSize: "36px", marginBottom: "25px" }}>
    Book a Free Consultation
  </h1>

  <p style={{ fontSize: "18px", maxWidth: "700px", margin: "0 auto 30px" }}>
     Need guidance on UI/UX, website development, React projects, or tech career?
     <br></br>
     <br></br>
    Get expert one-on-one support to solve your doubts and plan your next steps.
  </p>

  <button
    style={{
      background: "#ffcc00",
      color: "#000",
      border: "none",
      padding: "12px 25px",
      fontSize: "16px",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "bold",
      transition: "0.3s",
    }}
    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
  >
    Book Now
  </button>
</div>


      {/* CLIENT REVIEWS */}
      <div style={{ padding: "50px 20px", background: "#f8f8f8" }}>
        <h2 style={{ textAlign: "center", marginBottom: "30px" }}>Client Reviews</h2>

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {[
            ["Amazing work! The website runs super smooth.", "Rahul Sharma"],
            ["Clean design and great attention to detail.", "Priya Verma"],
            ["Delivered before the deadline. Highly recommended!", "Aman Gupta"],
            ["Fantastic UI/UX skills. My users loved it!", "Sneha Kapoor"],
            ["Very professional and supportive.", "Karan Malhotra"],
            ["Exceeded expectations! Will hire again.", "Arjun Mehta"],
            ["Their real-world project approach helped me build confidence", "Sohan Khan"],
            ["Training is great for aspiring developers", "Raj Gupta"],

        
          ].map(([text, name], i) => (
            <div
              key={i}
              style={{
                background: "#fff",
                borderRadius: "10px",
                maxWidth: "300px",
                padding: "20px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                textAlign: "center",
              }}
            >
              <p>"{text}"</p>
              <div style={{ color: "#f4c430", fontSize: "20px", marginTop: "10px" }}>⭐⭐⭐⭐⭐</div>
              <h4 style={{ marginTop: "15px" }}>— {name}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;






