import { z } from "zod";

// Authentication schemas
export const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
  role: z.enum(["creator", "client"], { required_error: "Please select a role" })
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"]
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required")
});

export const gigSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  location: z.string().min(3, "Location is required"),
  budget: z.number().min(1, "Budget must be at least $1"),
  category: z.string().min(1, "Category is required"),
  clientId: z.string()
});

export const creatorProfileSchema = z.object({
  portfolio: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  bio: z.string().optional(),
  availability: z.enum(["available", "busy", "unavailable"]),
  categories: z.array(z.string()).min(1, "Select at least one category"),
  userId: z.string()
});

// TypeScript types
export type SignupData = z.infer<typeof signupSchema>;
export type LoginData = z.infer<typeof loginSchema>;
export type GigData = z.infer<typeof gigSchema>;
export type CreatorProfileData = z.infer<typeof creatorProfileSchema>;

// User insert type (for new user creation)
export type InsertUser = Omit<User, '_id' | 'createdAt' | 'updatedAt'>;

// User interface for MongoDB
export interface User {
  _id?: string;
  name: string;
  email: string;
  password: string;
  role: "creator" | "client";
  createdAt?: Date;
  updatedAt?: Date;
}

// Gig interface for MongoDB
export interface Gig {
  _id?: string;
  title: string;
  description: string;
  location: string;
  budget: number;
  category: string;
  clientId: string;
  status: "open" | "assigned" | "completed";
  createdAt?: Date;
  updatedAt?: Date;
}

// Creator Profile interface for MongoDB
export interface CreatorProfile {
  _id?: string;
  userId: string;
  portfolio?: string;
  bio?: string;
  availability: "available" | "busy" | "unavailable";
  categories: string[];
  rating?: number;
  completedGigs?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

// API Response types
export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: {
    id: string;
    name: string;
    email: string;
    role: "creator" | "client";
  };
}
