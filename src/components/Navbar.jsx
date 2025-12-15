import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar, Nav, Container, Button } from "react-bootstrap";

const NavigationBar = () => {
  const navigate = useNavigate();

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          🛒 IT Market
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">
              🏠 Home
            </Nav.Link>
            <Nav.Link as={Link} to="/products">
              📦 Products
            </Nav.Link>
            <Nav.Link as={Link} to="/about">
              ℹ️ About
            </Nav.Link>
          </Nav>
          <Nav>
            <Button
              variant="outline-light"
              className="me-2"
              onClick={() => navigate("/cart")}
            >
              🛍️ Cart
            </Button>
            <Button variant="primary" onClick={() => navigate("/login")}>
              🔐 Login
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
