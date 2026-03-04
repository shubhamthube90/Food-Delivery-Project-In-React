import React from "react";
import PRODUCTS from "../data/products";
import ProductCard from "../components/ProductCard";
import { Container, Row, Col } from "react-bootstrap";

export default function Menu({ onAdd }) {
  return (
    <Container className="mt-5">
      <h2 className="mb-3">Popular Near You</h2>
      <Row xs={1} sm={2} md={3} lg={3} className="g-4">
        {PRODUCTS.map(p => (
          <Col key={p.id}>
            <ProductCard product={p} onAdd={onAdd}/>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
