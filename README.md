# Indoor Ground Management System

A comprehensive web-based system for managing indoor ground bookings, featuring user authentication, ground listings, booking management, and reviews.

## 📁 Project Structure

```
Indoor-Ground-Management-System/
├── backend/                 # Express.js REST API
│   ├── src/
│   │   ├── controllers/    # Request handlers
│   │   ├── models/         # Database schemas
│   │   ├── routes/         # API endpoints
│   │   ├── middleware/     # Authentication & validation
│   │   ├── config/         # Database configuration
│   │   └── index.js        # Server entry point
│   ├── package.json
│   └── .env.example        # Environment variables template
├── frontend/               # React.js application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── App.js          # Main App component
│   │   └── index.js        # React entry point
│   ├── public/             # Static assets
│   └── package.json
└── docs/                   # Documentation
```

## 🚀 Features

- **User Management**: Registration, login, profile management
- **Ground Management**: Browse, view details, filter grounds
- **Booking System**: Easy booking with date/time selection
- **Reviews & Ratings**: Users can leave reviews and ratings
- **Payment Integration**: Total price calculation based on duration
- **Authentication**: JWT-based user authentication
- **Responsive Design**: Mobile-friendly interface

## 🛠️ Tech Stack

### Backend
- **Node.js & Express.js** - Server framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React** - UI library
- **React Router** - Routing
- **Bootstrap & React Bootstrap** - UI components
- **Axios** - HTTP client

## 📋 Prerequisites

- Node.js (v14+)
- npm or yarn
- MongoDB (local or MongoDB Atlas)

## 🔧 Setup Instructions

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from template:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/indoor-ground-management
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

5. Start the server:
```bash
npm run dev  # Development with nodemon
# or
npm start   # Production
```

The API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh-token` - Refresh JWT token

### Grounds
- `GET /api/grounds` - Get all grounds
- `GET /api/grounds/:id` - Get ground by ID
- `POST /api/grounds` - Create ground (admin)
- `PUT /api/grounds/:id` - Update ground (admin)
- `DELETE /api/grounds/:id` - Delete ground (admin)
- `POST /api/grounds/:id/reviews` - Add review

### Bookings
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/:id` - Get booking by ID
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking
- `GET /api/bookings/user/:userId` - Get user's bookings

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## 📝 Database Models

### User Schema
- firstName, lastName
- email (unique)
- password (hashed)
- phone
- role (user/admin/groundManager)
- profilePicture
- address, city, state, zipCode
- timestamps

### Ground Schema
- name, description
- location (address, city, coordinates)
- capacity
- pricePerHour
- amenities []
- images []
- isAvailable
- operatingHours
- rating
- reviews []
- timestamps

### Booking Schema
- groundId (reference)
- userId (reference)
- bookingDate
- startTime, endTime
- numberOfParticipants
- status (pending/confirmed/cancelled/completed)
- totalPrice
- paymentStatus (unpaid/paid/refunded)
- specialRequests
- timestamps

## 🔐 Authentication

The system uses JWT (JSON Web Tokens) for authentication:
1. User registers or logs in
2. Server returns JWT token
3. Token stored in localStorage
4. Token sent in Authorization header for protected routes
5. Server verifies token on each request

## 🚀 Deployment

### Backend Deployment (Heroku/Railway)
1. Set environment variables
2. Deploy to hosting platform
3. MongoDB Atlas for database

### Frontend Deployment (Vercel/Netlify)
1. Build production bundle: `npm run build`
2. Deploy `build` folder
3. Configure API endpoint for production

## 📄 License

ISC License

## 👥 Author

NethuSanjana

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests.

## 📞 Support

For support, please open an issue in the repository.
