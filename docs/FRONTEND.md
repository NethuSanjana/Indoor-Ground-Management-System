# Frontend Documentation

## Overview
The frontend is built with React and provides a user-friendly interface for booking indoor grounds.

## Getting Started

### Installation
```bash
npm install
```

### Running the Application
```bash
npm start
```

The app will open at `http://localhost:3000`

### Building for Production
```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   └── Navigation.js       # Navigation bar component
├── pages/
│   ├── Home.js            # Homepage
│   ├── Grounds.js         # Grounds listing
│   ├── GroundDetail.js    # Ground details & booking
│   ├── Bookings.js        # User's bookings
│   ├── Login.js           # Login page
│   ├── Register.js        # Registration page
│   └── Profile.js         # User profile
├── services/
│   └── api.js             # API integration
├── App.js                 # Main app component
├── App.css                # Global styles
├── index.js               # React entry point
└── public/
    └── index.html         # HTML template
```

## Features

### 1. Home Page
- Welcome message
- Quick access to grounds
- Feature highlights

### 2. Grounds Listing
- Display all available grounds
- Show ground image, name, location
- Price per hour
- Average rating
- Link to ground details

### 3. Ground Details
- Full ground information
- High-quality images
- Amenities list
- Operating hours
- Reviews and ratings
- Inline booking form

### 4. Booking System
- Date and time selection
- Participant count
- Automatic price calculation
- Booking confirmation

### 5. User Management
- User registration
- Login/Logout
- Profile editing
- Address management

### 6. Booking Management
- View all user bookings
- Booking status tracking
- Cancel bookings
- View booking details

## API Integration

The `api.js` service provides methods for:

```javascript
// Authentication
authService.register(data)
authService.login(data)
authService.logout()

// Grounds
groundService.getAll()
groundService.getById(id)
groundService.create(data)
groundService.update(id, data)
groundService.delete(id)
groundService.addReview(id, data)

// Bookings
bookingService.getAll()
bookingService.getById(id)
bookingService.create(data)
bookingService.update(id, data)
bookingService.cancel(id, data)
bookingService.getUserBookings(userId)

// Users
userService.getAll()
userService.getById(id)
userService.update(id, data)
userService.delete(id)
```

## Styling

The application uses:
- **Bootstrap 5** - Component framework
- **React Bootstrap** - React wrapper for Bootstrap
- **Custom CSS** - Global and component-specific styling

## State Management

Currently uses React hooks and localStorage:
- `useState` - Component state
- `useEffect` - Side effects
- `localStorage` - Persist user data

## Authentication Flow

1. User registers or logs in
2. JWT token received from backend
3. Token stored in localStorage
4. Token automatically added to API requests
5. Protected routes check for authentication

## Responsive Design

The application is fully responsive:
- Mobile-first approach
- Bootstrap grid system
- Flexible layouts
- Touch-friendly buttons

## Performance Optimizations

- Lazy loading of images
- Efficient state updates
- Route-based code splitting
- API request caching where applicable

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.8.0",
  "axios": "^1.3.0",
  "bootstrap": "^5.2.3",
  "react-bootstrap": "^2.6.0"
}
```

## Future Enhancements

- TypeScript integration
- Redux/Context API for state management
- Advanced filtering & search
- Image upload functionality
- Dark mode support
- Progressive Web App (PWA)
- Real-time notifications
- Payment integration UI
