import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Row, Col, Card, Button, Spinner, Alert } from 'react-bootstrap';
import { groundService } from '../services/api';

function Grounds() {
  const [grounds, setGrounds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchGrounds();
  }, []);

  const fetchGrounds = async () => {
    try {
      setLoading(true);
      const response = await groundService.getAll();
      setGrounds(response.data);
    } catch (err) {
      setError('Failed to load grounds');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Spinner animation="border" />;
  if (error) return <Alert variant="danger">{error}</Alert>;

  return (
    <>
      <h2 className="mb-4">Available Grounds</h2>
      <Row>
        {grounds.map((ground) => (
          <Col md={6} lg={4} key={ground._id} className="mb-4">
            <Card className="ground-card h-100">
              {ground.images && ground.images[0] && (
                <Card.Img variant="top" src={ground.images[0]} className="ground-image" />
              )}
              <Card.Body className="ground-info">
                <Card.Title>{ground.name}</Card.Title>
                <p className="text-muted">{ground.location?.city || 'Location'}</p>
                <p>{ground.description}</p>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="rating">⭐ {ground.rating?.toFixed(1) || 'N/A'}</span>
                  <span className="fw-bold">${ground.pricePerHour}/hr</span>
                </div>
                <Link to={`/grounds/${ground._id}`}>
                  <Button variant="primary" className="w-100">
                    View Details
                  </Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
}

export default Grounds;
