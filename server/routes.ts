import type { Express } from "express";
import { Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { signupSchema, loginSchema, gigSchema, creatorProfileSchema } from "../shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Simple stub endpoints for demo
  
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
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: "User with this email already exists"
        });
      }

      // Create new user (simplified for demo)
      const newUser = await storage.createUser({
        name,
        email,
        password, // In production, this should be hashed
        role
      });

      res.status(201).json({
        success: true,
        message: "User registered successfully",
        user: {
          id: newUser._id!,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role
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

      // Find user by email (simplified for demo)
      const user = await storage.getUserByEmail(email);
      if (!user || user.password !== password) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password"
        });
      }

      res.json({
        success: true,
        message: "Login successful",
        user: {
          id: user._id!,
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

  // Creator Dashboard Routes
  
  /**
   * Get creator profile
   * GET /api/creator/profile
   */
  app.get("/api/creator/profile", async (req: Request, res: Response) => {
    try {
      // Return demo profile for now
      res.json({
        success: true,
        profile: {
          _id: "profile-123",
          userId: "user-123",
          portfolio: "https://example.com/portfolio",
          availability: "available",
          categories: ["photography", "videography"],
          rating: 4.8,
          completedGigs: 23
        }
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
  app.put("/api/creator/profile", async (req: Request, res: Response) => {
    try {
      const validationResult = creatorProfileSchema.omit({ userId: true }).safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: validationResult.error.errors
        });
      }

      // Return updated demo profile
      res.json({
        success: true,
        message: "Profile updated successfully",
        profile: {
          _id: "profile-123",
          userId: "user-123",
          ...validationResult.data,
          rating: 4.8,
          completedGigs: 23
        }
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
  app.get("/api/creator/gigs", async (req: Request, res: Response) => {
    try {
      // Return demo gigs
      const demoGigs = [
        {
          _id: "gig-1",
          title: "Wedding Photography",
          description: "Professional wedding photography for outdoor ceremony",
          location: "Central Park, NYC",
          budget: 800,
          category: "photography",
          clientId: "client-1",
          status: "open",
          createdAt: new Date()
        },
        {
          _id: "gig-2", 
          title: "Corporate Event Video",
          description: "Video coverage of company annual meeting",
          location: "Manhattan Conference Center",
          budget: 1200,
          category: "videography",
          clientId: "client-2",
          status: "open",
          createdAt: new Date()
        }
      ];

      res.json({
        success: true,
        gigs: demoGigs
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
  app.post("/api/client/gigs", async (req: Request, res: Response) => {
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
        clientId: "demo-client-id"
      };

      // Return demo created gig
      res.status(201).json({
        success: true,
        message: "Gig created successfully",
        gig: {
          _id: `gig-${Date.now()}`,
          ...gigData,
          status: "open",
          createdAt: new Date()
        }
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
  app.get("/api/client/gigs", async (req: Request, res: Response) => {
    try {
      // Return demo client gigs
      const demoClientGigs = [
        {
          _id: "client-gig-1",
          title: "Product Photography Session",
          description: "Professional product photos for e-commerce website",
          location: "Brooklyn Studio",
          budget: 600,
          category: "photography",
          clientId: "demo-client-id",
          status: "open",
          createdAt: new Date()
        }
      ];

      res.json({
        success: true,
        gigs: demoClientGigs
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
  app.get("/api/client/creators", async (req: Request, res: Response) => {
    try {
      // Return demo creators
      const demoCreators = [
        {
          _id: "creator-profile-1",
          userId: "creator-1",
          availability: "available",
          categories: ["photography", "videography"],
          portfolio: "https://example.com/portfolio1",
          rating: 4.9,
          completedGigs: 45,
          user: {
            name: "Alex Chen",
            email: "alex@example.com"
          }
        },
        {
          _id: "creator-profile-2", 
          userId: "creator-2",
          availability: "available",
          categories: ["photography"],
          portfolio: "https://example.com/portfolio2",
          rating: 4.7,
          completedGigs: 32,
          user: {
            name: "Sarah Johnson",
            email: "sarah@example.com"
          }
        }
      ];

      res.json({
        success: true,
        creators: demoCreators
      });
    } catch (error) {
      console.error("Get creators error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error"
      });
    }
  });

  // Apply to gig
  app.post("/api/gigs/apply", async (req: Request, res: Response) => {
    try {
      const { gigId, creatorId, message, portfolioLink, proposedPrice } = req.body;
      
      // Return success for demo purposes
      res.status(201).json({
        success: true,
        message: "Application submitted successfully"
      });
    } catch (error) {
      console.error("Apply to gig error:", error);
      res.status(500).json({
        success: false,
        message: "Failed to submit application"
      });
    }
  });

  // Get applicants for a gig
  app.get("/api/gigs/:gigId/applicants", async (req: Request, res: Response) => {
    try {
      const { gigId } = req.params;
      
      // Return demo applicants
      const demoApplicants = [
        {
          _id: "app-1",
          creatorId: "creator-1",
          message: "I'm a professional photographer with 5+ years of experience in wedding photography. I specialize in candid moments and natural lighting. I'd love to capture your special day!",
          portfolioLink: "https://myportfolio.com/weddings",
          proposedPrice: 750,
          status: "pending",
          creator: {
            name: "Sarah Johnson",
            email: "sarah@example.com"
          }
        },
        {
          _id: "app-2",
          creatorId: "creator-2", 
          message: "Professional videographer specializing in corporate events. I have experience with multi-camera setups and live streaming. Can deliver edited highlights within 48 hours.",
          portfolioLink: "https://vimeo.com/mycorporatevideos",
          proposedPrice: 1100,
          status: "pending",
          creator: {
            name: "Mike Chen",
            email: "mike@example.com"
          }
        }
      ];
      
      res.json({
        success: true,
        applicants: demoApplicants
      });
    } catch (error) {
      console.error("Get applicants error:", error);
      res.status(500).json({
        success: false,
        message: "Failed to get applicants"
      });
    }
  });

  // Assign gig to creator
  app.put("/api/gigs/:gigId/assign", async (req: Request, res: Response) => {
    try {
      const { gigId } = req.params;
      const { creatorId } = req.body;
      
      res.json({
        success: true,
        message: "Gig assigned successfully"
      });
    } catch (error) {
      console.error("Assign gig error:", error);
      res.status(500).json({
        success: false,
        message: "Failed to assign gig"
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
