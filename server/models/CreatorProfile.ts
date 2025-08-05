import mongoose from 'mongoose';
import { CreatorProfile } from '../../shared/schema';

const creatorProfileSchema = new mongoose.Schema<CreatorProfile>({
  userId: {
    type: String,
    required: true,
    unique: true,
    ref: 'User'
  },
  portfolio: {
    type: String,
    default: ''
  },
  availability: {
    type: String,
    enum: ['available', 'busy', 'unavailable'],
    default: 'available'
  },
  categories: [{
    type: String,
    required: true
  }],
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  completedGigs: {
    type: Number,
    default: 0,
    min: 0
  }
}, {
  timestamps: true
});

export const CreatorProfileModel = mongoose.model<CreatorProfile>('CreatorProfile', creatorProfileSchema);