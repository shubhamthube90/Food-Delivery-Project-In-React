import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-section" style={{ marginBottom: "120px" }}>
      <div
        className="container mt-5 p-5 rounded-4"
        style={{
          background: "linear-gradient(135deg, #fff8f5, #ffe8d6)",
          boxShadow: "0 6px 25px rgba(0,0,0,0.08)",
        }}
      >
        <div className="row align-items-center justify-content-between">
          {/* LEFT SECTION */}
          <div className="col-md-6 mb-5 mb-md-0">
            <h1
              className="display-5 fw-bold mb-3"
              style={{ color: "#222", lineHeight: "1.2" }}
            >
              Delicious food — delivered fast 🍕🍔
            </h1>

            <p className="lead text-muted mb-4">
              Tasty meals from local kitchens, hot & fresh to your door.
            </p>

            <Link
              to="/menu"
              className="btn btn-lg px-4"
              style={{
                backgroundColor: "#007bff",
                color: "#fff",
                fontWeight: "500",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,123,255,0.3)",
                transition: "0.3s ease",
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              Explore Menu
            </Link>
          </div>

          {/* RIGHT SECTION - IMAGE */}
          <div className="col-md-6 text-center">
            <div
              style={{
                background: "#fff",
                borderRadius: "30px",
                padding: "35px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                display: "inline-block",
                transition: "0.4s ease",
              }}
              className="hover-scale"
            >
              <img
                src="unnamed.jpg"
                alt="Pizza"
                className="img-fluid rounded-4"
                style={{
                  maxWidth: "100%",
                  height: "380px", // 👈 Increased height
                  objectFit: "cover",
                  filter: "contrast(1.1) saturate(1.15)",
                  borderRadius: "20px",
                  transition: "0.3s ease",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform = "scale(1.05)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
