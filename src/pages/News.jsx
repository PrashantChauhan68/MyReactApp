// src/pages/News.jsx
import React, { useEffect, useState } from "react";

function News() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Your API key and URL
  const API_KEY = "633f1520537a4548890bc6e49b54e8f9";
  const url = `https://newsapi.org/v2/everything?q=tesla&from=2025-10-26&sortBy=publishedAt&apiKey=${API_KEY}`;

  // Helper function to truncate text https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=API_KEY  ,  https://newsapi.org/v2/everything?q=tesla&from=2025-10-19&sortBy=publishedAt&apiKey=${API_KEY}
  const truncateText = (text, wordLimit) => {
    if (!text) return "";
    const words = text.split(" ");
    if (words.length <= wordLimit) return text;
    return words.slice(0, wordLimit).join(" ") + "...";
  };

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch(url);
        const data = await res.json();

        if (data.articles && data.articles.length > 0) {
          setArticles(data.articles);
        } else {
          setError("No articles found or API limit reached");
        }
      } catch (err) {
        console.error("Error fetching news:", err);
        setError("Failed to fetch news");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [url]);

  if (loading)
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Loading news...</h2>;
  if (error)
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px", color: "red" }}>
        {error}
      </h2>
    );

  return (
    <div style={{ padding: "20px", background: "#f5f5f5" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>Latest Tesla News</h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-around",
          gap: "15px",
        }}
      >
        {articles.map((article, index) => (
          <div
            key={index}
            style={{
              width: "300px",
              background: "#fff",
              borderRadius: "10px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              padding: "15px",
              justifyContent: "space-between", // ensures Read More stays at bottom
            }}
          >
            {article.urlToImage && (
              <img
                src={article.urlToImage}
                alt={article.title}
                style={{
                  width: "100%",
                  height: "150px",
                  objectFit: "cover",
                  marginBottom: "10px",
                }}
              />
            )}

            <h3 style={{ margin: "0 0 10px" }}>{article.title}</h3>

            <p
              style={{
                fontSize: "0.9rem",
                color: "#555",
                minHeight: "60px", // fixed height for all descriptions
                overflow: "hidden", // hide overflow text
                marginBottom: "10px",
              }}
            >
              {truncateText(article.description, 10) || "No description available."}
            </p>

            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "10px",
                background: "#007bff",
                color: "#fff",
                textAlign: "center",
                borderRadius: "5px",
                textDecoration: "none",
              }}
            >
              Read More
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default News;


