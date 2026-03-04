import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom"; // ✅ Correct import

export default function About() {
  const navigate = useNavigate(); // ✅ Correct use of hook

  return (
    <div
      style={{
        background: "linear-gradient(to bottom right, #fff, #fff7f1)",
        minHeight: "100vh",
        paddingTop: "80px",
      }}
    >
      <Container className="mt-4">
        <Row className="justify-content-center">
          <Col md={10} lg={8}>
            <Card className="shadow-lg border-0 rounded-4 p-4">
              <div className="text-center mb-4">
                <h2
                  className="fw-bold"
                  style={{
                    background: "linear-gradient(90deg, #ff6a00, #ffb347)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  About FoodieExpress
                </h2>
                <hr
                  style={{
                    width: "60px",
                    height: "4px",
                    border: "none",
                    borderRadius: "10px",
                    background: "linear-gradient(90deg, #ff6a00, #ffb347)",
                    margin: "auto",
                  }}
                />
              </div>

              <p className="text-muted text-center" style={{ fontSize: "1.1rem" }}>
                FoodieExpress is your one-stop destination for fresh, hot, and
                delicious meals delivered straight to your door. Whether it’s a
                quick snack, a family dinner, or a late-night craving, we make
                food ordering easy, fast, and reliable. 🍕🍔🥗
              </p>

              <ul
                className="mt-4"
                style={{ fontSize: "1.05rem", lineHeight: "1.8" }}
              >
                <li>
                  🚴‍♂️ <strong>Fast & Reliable Delivery</strong> – Get your favorite
                  dishes delivered hot and fresh from nearby restaurants.
                </li>
                <li>
                  🍱 <strong>Wide Variety of Cuisines</strong> – From Indian and
                  Chinese to Continental and Italian, explore endless options.
                </li>
                <li>
                  💳 <strong>Easy & Secure Payments</strong> – Multiple payment
                  options with safe checkout.
                </li>
                <li>
                  ⭐ <strong>Customer Satisfaction First</strong> – We partner with
                  trusted restaurants to ensure quality and hygiene.
                </li>
              </ul>

              <p className="text-muted text-center mt-4">
                At FoodieExpress, we believe good food brings people together.
                Our mission is to make delicious meals accessible to everyone —
                anytime, anywhere.
              </p>

              {/* ✅ Working Button */}
              <div className="text-center mt-4">
                <button
                  className="btn btn-warning px-4 py-2 fw-semibold shadow-sm"
                  style={{
                    background: "linear-gradient(90deg, #ff6a00, #ffb347)",
                    border: "none",
                    color: "#fff",
                  }}
                  onClick={() => navigate("/menu")} // ✅ Correct usage
                >
                  Explore Menu
                </button>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
