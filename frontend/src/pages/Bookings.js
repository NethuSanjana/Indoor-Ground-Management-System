import React, { useState, useEffect } from 'react';
import { Table, Button, Alert, Spinner, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { bookingService } from '../services/api';

function Bookings({ user }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      fetchBookings();
    }
  }, [user, navigate]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await bookingService.getUserBookings(user.id);
      setBookings(response.data);
    } catch (err) {
      setError('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await bookingService.cancel(bookingId, {
          cancellationReason: 'User cancelled',
        });
        fetchBookings();
        alert('Booking cancelled successfully');
      } catch (err) {
        setError('Failed to cancel booking');
      }
    }
  };

  if (!user) return null;
  if (loading) return <Spinner animation="border" />;
  if (error) return <Alert variant="danger">{error}</Alert>;

  return (
    <>
      <h2 className="mb-4">My Bookings</h2>
      {bookings.length === 0 ? (
        <Alert variant="info">No bookings found. <a href="/grounds">Book a ground</a></Alert>
      ) : (
        <div className="table-responsive">
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Ground</th>
                <th>Date</th>
                <th>Time</th>
                <th>Participants</th>
                <th>Total Price</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id}>
                  <td>{booking.groundId?.name || 'Unknown'}</td>
                  <td>{new Date(booking.bookingDate).toLocaleDateString()}</td>
                  <td>{booking.startTime} - {booking.endTime}</td>
                  <td>{booking.numberOfParticipants}</td>
                  <td>${booking.totalPrice}</td>
                  <td>
                    <Badge bg={booking.status === 'confirmed' ? 'success' : booking.status === 'cancelled' ? 'danger' : 'warning'}>
                      {booking.status}
                    </Badge>
                  </td>
                  <td>
                    {booking.status !== 'cancelled' && booking.status !== 'completed' && (
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleCancel(booking._id)}
                      >
                        Cancel
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </>
  );
}

export default Bookings;
