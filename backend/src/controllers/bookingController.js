const Booking = require('../models/Booking');
const Ground = require('../models/Ground');

// Get all bookings
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate('groundId userId');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get booking by ID
exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('groundId userId');
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create booking
exports.createBooking = async (req, res) => {
  try {
    const ground = await Ground.findById(req.body.groundId);
    if (!ground) {
      return res.status(404).json({ message: 'Ground not found' });
    }

    // Calculate price
    const hours = parseInt(req.body.endTime.split(':')[0]) - parseInt(req.body.startTime.split(':')[0]);
    const totalPrice = ground.pricePerHour * hours;

    const booking = new Booking({
      ...req.body,
      totalPrice,
    });

    const newBooking = await booking.save();
    res.status(201).json(newBooking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update booking
exports.updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    Object.assign(booking, req.body);
    const updatedBooking = await booking.save();
    res.json(updatedBooking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Cancel booking
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    booking.status = 'cancelled';
    booking.paymentStatus = 'refunded';
    booking.cancellationDate = new Date();
    booking.cancellationReason = req.body.cancellationReason;

    const updatedBooking = await booking.save();
    res.json(updatedBooking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get user bookings
exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.userId }).populate('groundId');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
