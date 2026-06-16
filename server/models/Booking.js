import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  service: {
    type: String,
    required: [true, 'Please specify service required'],
    enum: [
      'Bodyguards',
      'Event Security',
      'Corporate Security',
      'Executive Protection',
      'Residential Security',
      'Security Teams'
    ]
  },
  date: {
    type: String,
    required: [true, 'Please specify date']
  },
  time: {
    type: String,
    required: [true, 'Please specify time']
  },
  location: {
    type: String,
    required: [true, 'Please specify location/address']
  },
  guards: {
    type: Number,
    required: [true, 'Please specify number of guards'],
    min: 1,
    default: 1
  },
  amount: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Active', 'Completed', 'Cancelled'],
    default: 'Pending'
  },
  requirements: {
    type: String,
    default: ''
  }
}, { timestamps: true });

export default mongoose.model('Booking', bookingSchema);
