# Backend API Documentation

## Overview
The backend is built with Express.js and MongoDB, providing RESTful API endpoints for the Indoor Ground Management System.

## Getting Started

### Installation
```bash
npm install
```

### Configuration
Create a `.env` file in the root directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/indoor-ground-management
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### Running the Server
```bash
npm run dev  # Development mode with auto-reload
npm start   # Production mode
```

## Project Structure

```
src/
├── config/
│   └── database.js         # MongoDB connection configuration
├── controllers/
│   ├── authController.js   # Authentication logic
│   ├── groundController.js # Ground management logic
│   ├── bookingController.js# Booking logic
│   └── userController.js   # User management logic
├── middleware/
│   └── auth.js             # JWT verification & role checking
├── models/
│   ├── User.js             # User schema
│   ├── Ground.js           # Ground schema
│   └── Booking.js          # Booking schema
├── routes/
│   ├── authRoutes.js       # Authentication routes
│   ├── groundRoutes.js     # Ground routes
│   ├── bookingRoutes.js    # Booking routes
│   └── userRoutes.js       # User routes
└── index.js                # Server entry point
```

## Error Handling

All endpoints follow standard HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

## Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- Role-based access control
- CORS enabled
- Input validation with express-validator

## Database Indexes

Recommended indexes for performance:
- User: email (unique)
- Ground: name, location.city, isAvailable
- Booking: groundId, userId, bookingDate, status

## Testing the API

Use Postman or curl to test endpoints:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "1234567890"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'

# Get all grounds
curl http://localhost:5000/api/grounds

# Create booking (requires token)
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_token>" \
  -d '{
    "groundId": "...",
    "userId": "...",
    "bookingDate": "2024-01-20",
    "startTime": "10:00",
    "endTime": "12:00",
    "numberOfParticipants": 10
  }'
```

## Future Enhancements

- Payment integration (Stripe, PayPal)
- Email notifications
- SMS notifications
- Advanced search & filtering
- Ground images upload
- Analytics & reporting
- Admin dashboard
