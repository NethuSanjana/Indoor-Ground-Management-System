# Database Schema Documentation

## Models Overview

### 1. User Model

**Collection**: `users`

```javascript
{
  firstName: String (required),
  lastName: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  phone: String (required),
  role: String (enum: ['user', 'admin', 'groundManager'], default: 'user'),
  isActive: Boolean (default: true),
  profilePicture: String,
  address: String,
  city: String,
  state: String,
  zipCode: String,
  createdAt: Date,
  updatedAt: Date
}
```

**Methods**:
- `matchPassword(enteredPassword)` - Compare password with hashed password

**Indexes**:
- email (unique)

---

### 2. Ground Model

**Collection**: `grounds`

```javascript
{
  name: String (required, maxlength: 100),
  description: String,
  location: {
    address: String,
    city: String,
    zipCode: String,
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  capacity: Number (required, min: 1),
  pricePerHour: Number (required, min: 0),
  amenities: [String],
  images: [String],
  isAvailable: Boolean (default: true),
  operatingHours: {
    openTime: String,
    closeTime: String
  },
  rating: Number (min: 0, max: 5, default: 0),
  reviews: [{
    userId: ObjectId (ref: 'User'),
    rating: Number,
    comment: String,
    createdAt: Date
  }],
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**:
- name
- location.city
- isAvailable
- rating

---

### 3. Booking Model

**Collection**: `bookings`

```javascript
{
  groundId: ObjectId (ref: 'Ground', required),
  userId: ObjectId (ref: 'User', required),
  bookingDate: Date (required),
  startTime: String (required, format: "HH:mm"),
  endTime: String (required, format: "HH:mm"),
  numberOfParticipants: Number (required, min: 1),
  status: String (enum: ['pending', 'confirmed', 'cancelled', 'completed'], default: 'pending'),
  totalPrice: Number (required),
  paymentStatus: String (enum: ['unpaid', 'paid', 'refunded'], default: 'unpaid'),
  specialRequests: String,
  cancellationReason: String,
  cancellationDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**:
- groundId
- userId
- bookingDate
- status

---

## Relationships

```
User (1) ----< (Many) Booking
Ground (1) ----< (Many) Booking
User (1) ----< (Many) Review (embedded in Ground.reviews)
```

## Data Validation Rules

### User Validation
- firstName: Required, trim
- lastName: Required, trim
- email: Required, unique, valid email format
- password: Required, min 6 characters, hashed before save
- phone: Required
- role: Must be one of ['user', 'admin', 'groundManager']

### Ground Validation
- name: Required, max 100 characters
- capacity: Required, minimum 1
- pricePerHour: Required, minimum 0
- location.city: Recommended for filtering

### Booking Validation
- groundId: Required, must exist
- userId: Required, must exist
- bookingDate: Required, must be future date
- startTime: Required, valid time format
- endTime: Required, must be after startTime
- numberOfParticipants: Required, min 1, max ground.capacity

## Database Statistics

- **Total Collections**: 3
- **Total Relationships**: 2 (Booking references User, Booking references Ground)
- **Embedded Documents**: Reviews array in Ground

## Query Examples

```javascript
// Get all bookings for a user
db.bookings.find({ userId: ObjectId("...") })

// Get all bookings for a ground
db.bookings.find({ groundId: ObjectId("...") })

// Get confirmed bookings for a date range
db.bookings.find({
  status: "confirmed",
  bookingDate: { $gte: new Date("2024-01-01"), $lte: new Date("2024-01-31") }
})

// Get grounds by city
db.grounds.find({ "location.city": "New York" })

// Get highly rated grounds
db.grounds.find({ rating: { $gte: 4.0 } })

// Get available grounds
db.grounds.find({ isAvailable: true })
```

## Backup Recommendations

- Daily automated backups
- MongoDB Atlas Backup (for cloud)
- Local backup scripts for critical data
- Point-in-time recovery enabled

## Performance Optimization

- Create indexes on frequently queried fields
- Use aggregation pipeline for complex queries
- Consider denormalization for read-heavy operations
- Monitor query performance regularly
