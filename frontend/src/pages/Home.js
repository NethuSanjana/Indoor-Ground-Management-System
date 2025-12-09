import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Row, Col } from 'react-bootstrap';

function Home() {
  return (
    <>
      <div className="hero">
        <h1>Welcome to Ground Management</h1>
        <p>Find and book your perfect indoor ground</p>
        <Link to="/grounds">
          <Button size="lg" variant="light">
            Explore Grounds
          </Button>
        </Link>
      </div>

      <Row className="mb-5">
        <Col md={4} className="mb-4">
          <div className="card">
            <div className="card-body text-center">
              <h3>🏟️</h3>
              <h5>Find Grounds</h5>
              <p>Browse and discover available indoor grounds in your area</p>
            </div>
          </div>
        </Col>
        <Col md={4} className="mb-4">
          <div className="card">
            <div className="card-body text-center">
              <h3>📅</h3>
              <h5>Easy Booking</h5>
              <p>Book your ground instantly with flexible time slots</p>
            </div>
          </div>
        </Col>
        <Col md={4} className="mb-4">
          <div className="card">
            <div className="card-body text-center">
              <h3>⭐</h3>
              <h5>Reviews</h5>
              <p>Read reviews and ratings from other users</p>
            </div>
          </div>
        </Col>
      </Row>
    </>
  );
}

export default Home;
