import mongoose from 'mongoose';
import { User } from '../../shared/schema';

const userSchema = new mongoose.Schema<User>({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  role: {
    type: String,
    required: true,
    enum: ['creator', 'client']
  }
}, {
  timestamps: true
});

export const UserModel = mongoose.model<User>('User', userSchema);