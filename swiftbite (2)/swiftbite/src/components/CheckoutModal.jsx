import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";

export default function CheckoutModal({ show, onHide, orderSummary, onSuccess }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!show) {
      setName(""); setPhone(""); setAddress(""); setProcessing(false);
    }
  }, [show]);

  const pay = () => {
    if (!name || !phone || !address) return alert("Please fill all fields");
    setProcessing(true);
    setTimeout(() => {
      const orderId = "ORD" + Math.floor(100000 + Math.random()*900000);
      onSuccess({ orderId, name, phone, address, summary: orderSummary });
      setProcessing(false);
    }, 1400);
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Checkout</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-2">
            <Form.Label>Full name</Form.Label>
            <Form.Control value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name"/>
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Phone</Form.Label>
            <Form.Control value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Mobile number"/>
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Address</Form.Label>
            <Form.Control as="textarea" value={address} onChange={e=>setAddress(e.target.value)} rows={2} placeholder="Delivery address"/>
          </Form.Group>

          <hr />
          <div className="d-flex justify-content-between">
            <div>Payable</div>
            <div className="fw-bold">₹{orderSummary ? orderSummary.total : 0}</div>
          </div>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Cancel</Button>
        <Button variant="primary" onClick={pay} disabled={processing}>{processing ? "Processing..." : `Pay ₹${orderSummary ? orderSummary.total : 0}`}</Button>
      </Modal.Footer>
    </Modal>
  );
}
