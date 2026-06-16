import Booking from '../models/Booking.js';

// Helper to simulate pricing matching client service specs
const calculatePricing = (service, guards) => {
  const baseRates = {
    'Bodyguards': 15000,
    'Event Security': 8000,
    'Corporate Security': 24000,
    'Executive Protection': 50000,
    'Residential Security': 30000,
    'Security Teams': 12000
  };

  const rate = baseRates[service] || 15000;
  // If event security, pricing is per group/guards. Bodyguard close protection is rate * guards.
  return rate * guards;
};

// @desc    Create a new security booking
// @route   POST /api/bookings
// @access  Private
export const createBooking = async (req, res) => {
  const { service, date, time, location, guards, requirements } = req.body;

  try {
    const amount = calculatePricing(service, Number(guards));

    const booking = await Booking.create({
      user: req.user._id,
      service,
      date,
      time,
      location,
      guards: Number(guards),
      amount,
      requirements
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user bookings or all bookings if admin
// @route   GET /api/bookings
// @access  Private
export const getBookings = async (req, res) => {
  try {
    let bookings;
    if (req.user.role === 'admin') {
      bookings = await Booking.find({}).populate('user', 'name email phone');
    } else {
      bookings = await Booking.find({ user: req.user._id });
    }
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update booking deployment status
// @route   PUT /api/bookings/:id/status
// @access  Private/Admin
export const updateBookingStatus = async (req, res) => {
  const { status } = req.body;

  try {
    const booking = await Booking.findById(req.id || req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking deployment not found' });
    }

    booking.status = status;
    const updatedBooking = await booking.save();
    res.json(updatedBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
