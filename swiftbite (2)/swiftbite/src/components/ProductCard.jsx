import React from "react";
import { Card, Button } from "react-bootstrap";

export default function ProductCard({ product, onAdd }) {
  return (
    <Card className="menu-card shadow-soft h-100">
      <div className="img-wrap">
        <Card.Img variant="top" src={product.img} />
      </div>
      <Card.Body className="d-flex flex-column">
        <Card.Title>{product.name}</Card.Title>
        <Card.Text className="text-muted small">{product.desc}</Card.Text>

        <div className="mt-auto d-flex align-items-center justify-content-between">
          <div>
            <div className="fw-bold">₹{product.price}</div>
            <div className="text-success small">Free delivery over ₹499</div>
          </div>
          <Button className="btn-add" onClick={() => onAdd(product)}>Add +</Button>
        </div>
      </Card.Body>
    </Card>
  );
}
