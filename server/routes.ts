import type { Express } from "express";
import { Request, Response } from "express";
import { createServer, type Server } from "http";
import bcrypt from "bcryptjs";
import { UserModel } from "./models/User";
import { GigModel } from "./models/Gig";
import { CreatorProfileModel } from "./models/CreatorProfile";
import { authenticateToken, requireCreatorRole, requireClientRole, generateToken } from "./middleware/auth";
import { signupSchema, loginSchema, gigSchema, creatorProfileSchema } from "../shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication Routes
  
  /**
   * User signup endpoint
   * POST /api/auth/signup
   */
  app.post("/api/auth/signup", async (req: Request, res: Response) => {
    try {
      const validationResult = signupSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: validationResult.error.errors
        });
      }

      const { name, email, password, role } = validationResult.data;

      // Check if user already exists
      const existingUser = await UserModel.findOne({ email });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: "User with this email already exists"
        });
      }

      // Hash password
      const saltRounds = 12;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      // Create new user
      const newUser = new UserModel({
        name,
        email,
        password: hashedPassword,
        role
      });

      const savedUser = await newUser.save();

      // Generate JWT token
      const token = generateToken(savedUser._id!.toString());

      // Create creator profile if user is a creator
      if (role === 'creator') {
        const creatorProfile = new CreatorProfileModel({
          userId: savedUser._id!.toString(),
          availability: 'available',
          categories: [],
          portfolio: '',
          rating: 0,
          completedGigs: 0
        });
        await creatorProfile.save();
      }

      res.status(201).json({
        success: true,
        message: "User registered successfully",
        token,
        user: {
          id: savedUser._id!.toString(),
          name: savedUser.name,
          email: savedUser.email,
          role: savedUser.role
        }
      });

    } catch (error) {
      console.error("Signup error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error"
      });
    }
  });

  /**
   * User login endpoint
   * POST /api/auth/login
   */
  app.post("/api/auth/login", async (req: Request, res: Response) => {
    try {
      const validationResult = loginSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: validationResult.error.errors
        });
      }

      const { email, password } = validationResult.data;

      // Find user by email
      const user = await UserModel.findOne({ email });
      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password"
        });
      }

      // Verify password
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password"
        });
      }

      // Generate JWT token
      const token = generateToken(user._id!.toString());

      res.json({
        success: true,
        message: "Login successful",
        token,
        user: {
          id: user._id!.toString(),
          name: user.name,
          email: user.email,
          role: user.role
        }
      });

    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error"
      });
    }
  });

  /**
   * Get current user info
   * GET /api/auth/me
   */
  app.get("/api/auth/me", authenticateToken, async (req: Request, res: Response) => {
    res.json({
      success: true,
      user: req.user
    });
  });

  // Creator Dashboard Routes
  
  /**
   * Get creator profile
   * GET /api/creator/profile
   */
  app.get("/api/creator/profile", authenticateToken, requireCreatorRole, async (req: Request, res: Response) => {
    try {
      const profile = await CreatorProfileModel.findOne({ userId: req.user!.id });
      
      if (!profile) {
        return res.status(404).json({
          success: false,
          message: "Creator profile not found"
        });
      }

      res.json({
        success: true,
        profile
      });
    } catch (error) {
      console.error("Get creator profile error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error"
      });
    }
  });

  /**
   * Update creator profile
   * PUT /api/creator/profile
   */
  app.put("/api/creator/profile", authenticateToken, requireCreatorRole, async (req: Request, res: Response) => {
    try {
      const validationResult = creatorProfileSchema.omit({ userId: true }).safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: validationResult.error.errors
        });
      }

      const profileData = validationResult.data;

      const updatedProfile = await CreatorProfileModel.findOneAndUpdate(
        { userId: req.user!.id },
        profileData,
        { new: true, upsert: true }
      );

      res.json({
        success: true,
        message: "Profile updated successfully",
        profile: updatedProfile
      });

    } catch (error) {
      console.error("Update creator profile error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error"
      });
    }
  });

  /**
   * Get available gigs for creator
   * GET /api/creator/gigs
   */
  app.get("/api/creator/gigs", authenticateToken, requireCreatorRole, async (req: Request, res: Response) => {
    try {
      const gigs = await GigModel.find({ status: 'open' })
        .sort({ createdAt: -1 })
        .limit(20);

      res.json({
        success: true,
        gigs
      });
    } catch (error) {
      console.error("Get creator gigs error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error"
      });
    }
  });

  // Client Dashboard Routes
  
  /**
   * Create new gig
   * POST /api/client/gigs
   */
  app.post("/api/client/gigs", authenticateToken, requireClientRole, async (req: Request, res: Response) => {
    try {
      const validationResult = gigSchema.omit({ clientId: true }).safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: validationResult.error.errors
        });
      }

      const gigData = {
        ...validationResult.data,
        clientId: req.user!.id
      };

      const newGig = new GigModel(gigData);
      const savedGig = await newGig.save();

      res.status(201).json({
        success: true,
        message: "Gig created successfully",
        gig: savedGig
      });

    } catch (error) {
      console.error("Create gig error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error"
      });
    }
  });

  /**
   * Get client's gigs
   * GET /api/client/gigs
   */
  app.get("/api/client/gigs", authenticateToken, requireClientRole, async (req: Request, res: Response) => {
    try {
      const gigs = await GigModel.find({ clientId: req.user!.id })
        .sort({ createdAt: -1 });

      res.json({
        success: true,
        gigs
      });
    } catch (error) {
      console.error("Get client gigs error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error"
      });
    }
  });

  /**
   * Get available creators for client
   * GET /api/client/creators
   */
  app.get("/api/client/creators", authenticateToken, requireClientRole, async (req: Request, res: Response) => {
    try {
      const creators = await CreatorProfileModel.find({ availability: 'available' })
        .populate('userId', 'name email')
        .limit(20);

      res.json({
        success: true,
        creators
      });
    } catch (error) {
      console.error("Get creators error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error"
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
