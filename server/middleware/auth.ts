import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { UserModel } from '../models/User';

// Extend Express Request type to include user
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        name: string;
        role: 'creator' | 'client';
      };
    }
  }
}

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production';

/**
 * Middleware to verify JWT token and authenticate user
 */
export const authenticateToken = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({ 
        success: false, 
        message: 'Access token required' 
      });
    }

    // Verify JWT token
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    // Find user in database
    const user = await UserModel.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid token - user not found' 
      });
    }

    // Add user info to request object
    req.user = {
      id: user._id!.toString(),
      email: user.email,
      name: user.name,
      role: user.role
    };

    next();
  } catch (error) {
    return res.status(403).json({ 
      success: false, 
      message: 'Invalid or expired token' 
    });
  }
};

/**
 * Middleware to check if user has creator role
 */
export const requireCreatorRole = (req: Request, res: Response, next: NextFunction) => {
  if (!req.user || req.user.role !== 'creator') {
    return res.status(403).json({ 
      success: false, 
      message: 'Creator access required' 
    });
  }
  next();
};

/**
 * Middleware to check if user has client role
 */
export const requireClientRole = (req: Request, res: Response, next: NextFunction) => {
  if (!req.user || req.user.role !== 'client') {
    return res.status(403).json({ 
      success: false, 
      message: 'Client access required' 
    });
  }
  next();
};

/**
 * Generate JWT token for user
 */
export const generateToken = (userId: string): string => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
};