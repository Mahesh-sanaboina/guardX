import mongoose from 'mongoose';

const guardSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name']
  },
  service: {
    type: String,
    required: [true, 'Please specify specialization service'],
    enum: [
      'Bodyguards',
      'Event Security',
      'Corporate Security',
      'Executive Protection',
      'Residential Security',
      'Security Teams'
    ]
  },
  rating: {
    type: Number,
    default: 5.0,
    min: 1.0,
    max: 5.0
  },
  status: {
    type: String,
    enum: ['Active', 'On Duty', 'Offline'],
    default: 'Active'
  },
  phone: {
    type: String,
    required: [true, 'Please add a phone number']
  }
}, { timestamps: true });

export default mongoose.model('Guard', guardSchema);
