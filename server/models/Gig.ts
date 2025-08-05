import mongoose from 'mongoose';
import { Gig } from '../../shared/schema';

const gigSchema = new mongoose.Schema<Gig>({
  title: {
    type: String,
    required: true,
    minlength: 3
  },
  description: {
    type: String,
    required: true,
    minlength: 10
  },
  location: {
    type: String,
    required: true,
    minlength: 3
  },
  budget: {
    type: Number,
    required: true,
    min: 1
  },
  category: {
    type: String,
    required: true
  },
  clientId: {
    type: String,
    required: true,
    ref: 'User'
  },
  status: {
    type: String,
    enum: ['open', 'assigned', 'completed'],
    default: 'open'
  }
}, {
  timestamps: true
});

export const GigModel = mongoose.model<Gig>('Gig', gigSchema);