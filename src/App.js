import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

const Products = () => {
  return (
    <Container>
      <h1 className="my-4">All Products</h1>
      <Row xs={1} md={2} lg={3} className="g-4">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <Col key={item}>
            <Card className="h-100">
              <Card.Img
                variant="top"
                src={`https://via.placeholder.com/300x200?text=Product+${item}`}
              />
              <Card.Body>
                <Card.Title>Product {item}</Card.Title>
                <Card.Text>
                  Description for product {item}. High-quality IT equipment.
                </Card.Text>
                <Button variant="primary">View Details</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Products;
