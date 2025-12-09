import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Row, Col, Button, Form, Alert, Spinner } from 'react-bootstrap';
import { groundService, bookingService } from '../services/api';

function GroundDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ground, setGround] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [booking, setBooking] = useState({
    bookingDate: '',
    startTime: '',
    endTime: '',
    numberOfParticipants: 1,
  });
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchGround();
  }, [id]);

  const fetchGround = async () => {
    try {
      setLoading(true);
      const response = await groundService.getById(id);
      setGround(response.data);
    } catch (err) {
      setError('Failed to load ground details');
    } finally {
      setLoading(false);
    }
  };

  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBooking((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      await bookingService.create({
        groundId: id,
        userId: user.id,
        ...booking,
      });
      alert('Booking created successfully!');
      navigate('/bookings');
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    }
  };

  if (loading) return <Spinner animation="border" />;
  if (error) return <Alert variant="danger">{error}</Alert>;
  if (!ground) return <Alert variant="warning">Ground not found</Alert>;

  return (
    <>
      <Row>
        <Col md={8}>
          {ground.images && ground.images[0] && (
            <img src={ground.images[0]} alt={ground.name} className="img-fluid rounded mb-4" />
          )}
          <h1>{ground.name}</h1>
          <p className="text-muted">{ground.location?.address || 'No address'}</p>
          <h5>Description</h5>
          <p>{ground.description}</p>
          <h5>Amenities</h5>
          <ul>
            {ground.amenities?.map((amenity, idx) => (
              <li key={idx}>{amenity}</li>
            ))}
          </ul>
          <div className="mt-4">
            <h5>Reviews ({ground.reviews?.length || 0})</h5>
            {ground.reviews?.map((review, idx) => (
              <div key={idx} className="mb-3 p-3 bg-light rounded">
                <div className="d-flex justify-content-between">
                  <strong>⭐ {review.rating}</strong>
                  <small className="text-muted">{new Date(review.createdAt).toLocaleDateString()}</small>
                </div>
                <p>{review.comment}</p>
              </div>
            ))}
          </div>
        </Col>
        <Col md={4}>
          <div className="booking-form sticky-top" style={{ top: '80px' }}>
            <h3 className="mb-3">${ground.pricePerHour}/hour</h3>
            <Form onSubmit={handleBooking}>
              <Form.Group className="mb-3">
                <Form.Label>Date</Form.Label>
                <Form.Control
                  type="date"
                  name="bookingDate"
                  value={booking.bookingDate}
                  onChange={handleBookingChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Start Time</Form.Label>
                <Form.Control
                  type="time"
                  name="startTime"
                  value={booking.startTime}
                  onChange={handleBookingChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>End Time</Form.Label>
                <Form.Control
                  type="time"
                  name="endTime"
                  value={booking.endTime}
                  onChange={handleBookingChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Number of Participants</Form.Label>
                <Form.Control
                  type="number"
                  name="numberOfParticipants"
                  value={booking.numberOfParticipants}
                  onChange={handleBookingChange}
                  min={1}
                  max={ground.capacity}
                  required
                />
              </Form.Group>
              <Button variant="primary" type="submit" className="w-100 mb-2">
                Book Now
              </Button>
              {!user && <p className="text-center text-muted">Please login to book</p>}
            </Form>
          </div>
        </Col>
      </Row>
    </>
  );
}

export default GroundDetail;
