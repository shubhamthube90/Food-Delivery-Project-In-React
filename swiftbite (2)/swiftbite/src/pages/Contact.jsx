import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";

export default function Contact() {
  return (
    <div style={{ background: "linear-gradient(135deg, #ffffffff, #ffffffff)", minHeight: "100vh", color: "#fff" }}>
      <Container className="py-5">
        <div className="text-center mb-5">
          <h1 className="fw-bold text-dark">📞 Contact Us</h1>
          <p className="lead  text-dark">We’d love to hear from you! Reach out for any queries or feedback.</p>
        </div>

        <Row className="align-items-center">
          {/* Contact Info Section */}
          <Col md={5} className="mb-4">
            <div className="p-4 rounded shadow-lg bg-dark bg-opacity-75">
              <h4 className="mb-3 text-warning">Get in Touch</h4>
              <p><FaEnvelope className="me-2 text-info" /> support@foodieexpress.com</p>
              <p><FaPhone className="me-2 text-info" /> +91 98765 43210</p>
              <p><FaMapMarkerAlt className="me-2 text-info" /> Pune, Maharashtra, India</p>

              <hr className="text-light" />
              <h5 className="text-warning">Follow us</h5>
              <div className="d-flex gap-3 mt-2">
                <a href="#" className="text-light fs-4"><FaInstagram /></a>
                <a href="#" className="text-light fs-4"><FaFacebook /></a>
                <a href="#" className="text-light fs-4"><FaTwitter /></a>
              </div>
            </div>
          </Col>

          {/* Contact Form Section */}
          <Col md={7}>
            <div className="p-4 rounded shadow-lg bg-light text-dark">
              <h4 className="fw-bold mb-3">Send us a Message 💬</h4>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter your name" required />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="Enter your email" required />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Message</Form.Label>
                  <Form.Control as="textarea" rows={4} placeholder="Write your message here..." required />
                </Form.Group>

                <Button variant="warning" type="submit" className="fw-bold w-100">
                  Send Message 🚀
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
