import React, { useState } from "react";
import { Link } from "react-router-dom";

const Resources = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [imageErrors, setImageErrors] = useState({});

  const websites = [
    {
      id: 1,
      name: "E-Secretary KP",
      url: "https://esecretary.kp.gov.pk/",
      description: "Official e-Secretary portal for Khyber Pakhtunkhwa government services",
      icon: "/images/logos/esecretary.jpeg",
      fallback: "🏛️",
      color: "#2c3e50",
      category: "Government Services"
    },
    {
      id: 2,
      name: "AgriGIS KP",
      url: "https://agrigis.kp.gov.pk/",
      description: "Agricultural Geographic Information System for KP - Mapping agricultural resources",
      icon: "/images/logos/agrigishub.jpeg",
      fallback: "🗺️",
      color: "#27ae60",
      category: "Agriculture"
    },
    {
      id: 3,
      name: "Agri Task Force KP",
      url: "http://agritaskforce.kp.gov.pk/",
      description: "Agricultural Task Force for Khyber Pakhtunkhwa - Supporting farmers",
      icon: "/images/logos/agrigistaskforce.jpeg",
      fallback: "👨‍🌾",
      color: "#2980b9",
      category: "Agriculture"
    },
    {
      id: 4,
      name: "Agriculture Department KP",
      url: "https://agriculture.kp.gov.pk/",
      description: "Official Agriculture Department website for Khyber Pakhtunkhwa",
      icon: "/images/logos/agriculture.png",
      fallback: "🌾",
      color: "#1abc9c",
      category: "Agriculture"
    },
    {
      id: 5,
      name: "Kissan Bazar KP",
      url: "https://kissanbazar.kp.gov.pk/",
      description: "Online marketplace for farmers in Khyber Pakhtunkhwa",
      icon: "/images/logos/kissan.png",
      fallback: "🛒",
      color: "#e67e22",
      category: "Marketplace"
    }
  ];

  const categories = ["all", ...new Set(websites.map(w => w.category))];

  const filteredWebsites = activeCategory === "all" 
    ? websites 
    : websites.filter(w => w.category === activeCategory);

  const handleImageError = (websiteId) => {
    setImageErrors(prev => ({ ...prev, [websiteId]: true }));
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #01411C 0%, #1a6b3a 50%, #01411C 100%)",
      padding: "40px 20px"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto"
      }}>
        {/* Header */}
        <div style={{
          textAlign: "center",
          marginBottom: "50px",
          color: "white"
        }}>
          <h1 style={{
            fontSize: "clamp(32px, 4vw, 48px)",
            marginBottom: "10px",
            fontWeight: "700"
          }}>
            Government Resources
          </h1>
          <p style={{
            fontSize: "clamp(16px, 1.5vw, 20px)",
            opacity: 0.9
          }}>
            Useful links to government services and agricultural resources
          </p>
          <div style={{
            width: "80px",
            height: "4px",
            background: "#F9A826",
            margin: "20px auto",
            borderRadius: "2px"
          }} />
        </div>

        {/* Category Filters */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          justifyContent: "center",
          marginBottom: "40px"
        }}>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              style={{
                padding: "10px 25px",
                background: activeCategory === category 
                  ? "#F9A826" 
                  : "rgba(255, 255, 255, 0.15)",
                color: activeCategory === category ? "#01411C" : "white",
                border: activeCategory === category 
                  ? "2px solid #F9A826" 
                  : "1px solid rgba(255, 255, 255, 0.2)",
                borderRadius: "25px",
                fontSize: "14px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.3s ease",
                backdropFilter: "blur(10px)",
                textTransform: "capitalize"
              }}
              onMouseEnter={(e) => {
                if (activeCategory !== category) {
                  e.target.style.background = "rgba(255, 255, 255, 0.25)";
                  e.target.style.transform = "scale(1.05)";
                }
              }}
              onMouseLeave={(e) => {
                if (activeCategory !== category) {
                  e.target.style.background = "rgba(255, 255, 255, 0.15)";
                  e.target.style.transform = "scale(1)";
                }
              }}
            >
              {category === "all" ? "All Resources" : category}
            </button>
          ))}
        </div>

        {/* Website Cards Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "30px"
        }}>
          {filteredWebsites.map((website, index) => (
            <div
              key={website.id}
              style={{
                background: "rgba(255, 255, 255, 0.95)",
                borderRadius: "16px",
                padding: "30px",
                boxShadow: "0 10px 40px rgba(0, 0, 0, 0.2)",
                transition: "all 0.3s ease",
                cursor: "pointer",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow = "0 20px 60px rgba(0, 0, 0, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.2)";
              }}
              onClick={() => window.open(website.url, "_blank")}
            >
              {/* Logo/Icon */}
              <div style={{
                width: "80px",
                height: "80px",
                margin: "0 auto 15px auto",
                borderRadius: "50%",
                background: imageErrors[website.id] ? website.color : "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                border: "3px solid #01411C",
                boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.1) rotate(-5deg)";
                e.currentTarget.style.borderColor = "#F9A826";
                e.currentTarget.style.boxShadow = "0 8px 25px rgba(249, 168, 38, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1) rotate(0)";
                e.currentTarget.style.borderColor = "#01411C";
                e.currentTarget.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.1)";
              }}>
                {imageErrors[website.id] ? (
                  <span style={{ fontSize: "40px" }}>{website.fallback}</span>
                ) : (
                  <img 
                    src={website.icon} 
                    alt={website.name}
                    style={{
                      width: "80%",
                      height: "80%",
                      objectFit: "contain"
                    }}
                    onError={() => handleImageError(website.id)}
                  />
                )}
              </div>
              <h3 style={{
                color: "#01411C",
                fontSize: "20px",
                marginBottom: "10px",
                fontWeight: "700",
                textAlign: "center"
              }}>
                {website.name}
              </h3>
              <p style={{
                color: "#666",
                fontSize: "14px",
                lineHeight: "1.6",
                marginBottom: "15px",
                textAlign: "center"
              }}>
                {website.description}
              </p>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}>
                <span style={{
                  background: "#f0f0f0",
                  padding: "4px 12px",
                  borderRadius: "12px",
                  fontSize: "12px",
                  color: "#666"
                }}>
                  {website.category}
                </span>
                <span style={{
                  color: "#F9A826",
                  fontSize: "14px",
                  fontWeight: "600",
                  transition: "all 0.3s ease"
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "translateX(5px)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "translateX(0)";
                }}>
                  Visit →
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Back to Home Button */}
        <div style={{
          textAlign: "center",
          marginTop: "50px"
        }}>
          <Link
            to="/"
            style={{
              display: "inline-block",
              padding: "12px 30px",
              background: "white",
              color: "#01411C",
              textDecoration: "none",
              borderRadius: "25px",
              fontWeight: "600",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.2)"
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 8px 30px rgba(0, 0, 0, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.2)";
            }}
          >
            ← Back to Home
          </Link>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Resources;