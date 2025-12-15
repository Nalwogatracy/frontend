import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Spinner,
  Alert,
} from "react-bootstrap";
import { productAPI } from "../services/ApiService";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [connectionTest, setConnectionTest] = useState("Testing connection...");

  useEffect(() => {
    testBackendConnection();
    fetchProducts();
  }, []);

  const testBackendConnection = async () => {
    try {
      const response = await productAPI.getAll();
      setConnectionTest(
        `✅ Connected to backend! Found ${response.data.length} products`
      );
      console.log("Backend response:", response.data);
    } catch (err) {
      setConnectionTest(`❌ Connection failed: ${err.message}`);
      console.error("Connection error details:", err);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getAll();
      setProducts(response.data.slice(0, 6)); // Show first 6 products
      setError(null);
    } catch (err) {
      setError(`Failed to load products: ${err.message}`);
      console.error("Product fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">Loading products from backend...</p>
        <p className="text-muted small">{connectionTest}</p>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold">Welcome to IT Market</h1>
        <p className="lead">Your one-stop shop for IT products</p>

        <div
          className={`alert ${connectionTest.includes("✅") ? "alert-success" : "alert-danger"} mt-3`}
        >
          {connectionTest}
        </div>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      <h2 className="mb-4">Featured Products</h2>
      <Row xs={1} md={2} lg={3} className="g-4">
        {products.length > 0 ? (
          products.map((product) => (
            <Col key={product.id || Math.random()}>
              <Card className="h-100 shadow-sm">
                <Card.Img
                  variant="top"
                  src={product.image || "https://via.placeholder.com/300x200"}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title>{product.name || "IT Product"}</Card.Title>
                  <Card.Text className="text-muted">
                    {product.description || "High-quality IT equipment"}
                  </Card.Text>
                  <div className="mt-auto">
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="h4 text-primary">
                        ${product.price ? product.price.toFixed(2) : "99.99"}
                      </span>
                      <Button variant="primary" size="sm">
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <Col xs={12}>
            <Alert variant="warning">
              No products found. Make sure your Spring Boot backend is running
              correctly.
            </Alert>
          </Col>
        )}
      </Row>

      <div className="mt-5 p-4 bg-light rounded">
        <h3>🛠️ Quick Debug Info</h3>
        <div className="mt-3">
          <p>
            <strong>Backend URL:</strong> {process.env.REACT_APP_API_BASE_URL}
          </p>
          <p>
            <strong>Environment:</strong> {process.env.REACT_APP_ENV}
          </p>
          <p>
            <strong>Products loaded:</strong> {products.length}
          </p>
        </div>
      </div>
    </Container>
  );
};

export default Home;
