# ConnectGig - Real-time Location-based Gig Matching Platform

## Overview

ConnectGig is a modern web application that connects freelancers (creators) with local short-term gigs in real-time. The platform uses location-based matching to help clients find nearby creators for various services like photography, videography, and other creative work. The application features a vibrant, interactive landing page designed to showcase the platform's capabilities and convert visitors into users.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Framework**: 
  - Radix UI primitives for accessible, unstyled components
  - shadcn/ui component library built on top of Radix UI
  - Tailwind CSS for utility-first styling with custom CSS variables for theming
- **Build Tool**: Vite for fast development and optimized production builds
- **Animations**: Framer Motion for smooth, performant animations and interactions

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **Development**: tsx for TypeScript execution in development
- **Production Build**: esbuild for fast bundling and compilation

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Session Storage**: PostgreSQL-based sessions using connect-pg-simple
- **Development Storage**: In-memory storage interface for rapid prototyping

The application uses a shared schema pattern with TypeScript types exported from a common location, ensuring consistency between frontend and backend data models.

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL storage
- **User Model**: Simple username/password authentication system
- **Type Safety**: Zod schemas for request/response validation using drizzle-zod integration

### Styling and Design System
- **Design System**: Custom brand colors for ConnectGig including electric purple, neon blue, and sunset orange
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints
- **Component Architecture**: Modular UI components with consistent styling patterns
- **Theme Support**: CSS custom properties for light/dark mode support

## External Dependencies

### Database and Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting for scalable data storage
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect support

### UI and Styling
- **Radix UI**: Comprehensive collection of low-level UI primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Lucide React**: Modern icon library for consistent iconography
- **Framer Motion**: Animation library for smooth user interactions

### Development and Build Tools
- **Vite**: Fast build tool with React plugin and development server
- **TypeScript**: Static type checking across the entire application
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer plugins
- **ESBuild**: Fast JavaScript bundler for production builds

### Form and Data Handling
- **React Hook Form**: Performant form library with minimal re-renders
- **Hookform Resolvers**: Integration between React Hook Form and validation libraries
- **Zod**: TypeScript-first schema validation library
- **TanStack Query**: Powerful data synchronization for React applications

### Additional Libraries
- **class-variance-authority**: Utility for creating type-safe component variants
- **clsx**: Utility for constructing className strings conditionally
- **date-fns**: Modern JavaScript date utility library
- **cmdk**: Command menu component for enhanced user experience
- **wouter**: Minimalist routing library for React applications

The application is designed with a focus on developer experience, type safety, and modern web development practices, making it maintainable and scalable for future enhancements.