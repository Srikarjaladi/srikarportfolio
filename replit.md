# Portfolio Website - Srikar Jaladi

## Overview

An interactive, creative portfolio website showcasing Venkata Sai Srikar Jaladi's work as an engineer, entrepreneur, and founder of Treviant LLC. The site features a modern, storytelling-focused design with experimental interactive elements, emphasizing the narrative journey "From Engineer to Entrepreneur." Built as a single-page application with progressive revelation through scrolling, data-driven visualizations, and AI-powered chatbot assistance.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Tooling:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server with HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing
- Single-page application (SPA) architecture with scroll-based section navigation

**UI Component System:**
- Shadcn/ui component library (New York style variant) providing a comprehensive set of pre-built, accessible components
- Radix UI primitives for headless, accessible UI components (dialogs, dropdowns, tooltips, etc.)
- Tailwind CSS for utility-first styling with custom design system
- CSS variables for theme customization supporting both light and dark modes
- Framer Motion for animations and interactive transitions

**Design System:**
- Custom color palette: Deep Navy primary, Electric Cyan accents, with support for dark mode
- Typography: Space Grotesk (display), Inter (body), JetBrains Mono (code/data)
- Consistent spacing using Tailwind units (4, 8, 12, 16, 24)
- Component variants using class-variance-authority for consistent styling

**State Management:**
- TanStack React Query (v5) for server state management and API data fetching
- React Context API for theme management (light/dark mode toggle)
- Local component state using React hooks

**Key Features:**
- Interactive chatbot using custom message handling and UI
- Contact form with validation using React Hook Form and Zod schemas
- Animated timeline, project showcase, and skills sections
- Responsive navigation with scroll progress indicator
- Easter egg functionality (Konami code unlock)

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript for API endpoints
- ESM (ES Modules) module system
- HTTP server created using Node's built-in `http` module

**API Design:**
- RESTful endpoints for chat (`/api/chat`), contact form (`/api/contact`), and resume data
- JSON request/response format
- Request logging middleware for API routes
- Error handling middleware with consistent error responses

**Development Environment:**
- Vite integration in development mode with middleware mode for seamless HMR
- Custom logging utility for server-side events
- Static file serving in production mode

**Data Layer:**
- In-memory storage implementation (MemStorage class) for user data
- Structured data exported from TypeScript modules (resume-data.ts) for portfolio content
- Schema validation using Zod for runtime type safety

### Data Storage Solutions

**Current Implementation:**
- Portfolio data (projects, experiences, achievements, education, skills, timeline) stored as TypeScript objects in `client/src/data/resume-data.ts`
- In-memory Map-based storage for user data with IStorage interface abstraction
- No persistent database currently connected

**Database Configuration:**
- Drizzle ORM configured for PostgreSQL integration
- Schema defined in `shared/schema.ts` using Zod for validation
- Neon Database serverless driver (@neondatabase/serverless) included
- Database URL expected via environment variable `DATABASE_URL`
- Migration system configured via `drizzle.config.ts` with output to `./migrations`

**Design Rationale:**
The current architecture uses static data for portfolio content (appropriate for mostly static resume information) while maintaining the flexibility to add database persistence later. The IStorage interface abstraction allows easy migration from in-memory to database-backed storage without changing business logic.

### External Dependencies

**Third-Party UI Libraries:**
- Radix UI (@radix-ui/*) - Comprehensive set of unstyled, accessible component primitives
- Shadcn/ui - Pre-styled component system built on Radix UI
- Framer Motion - Animation library for interactive UI elements
- Embla Carousel - Carousel/slider functionality
- cmdk - Command menu component
- React Icons (react-icons) - Icon library including Lucide icons

**Form & Validation:**
- React Hook Form (@hookform/resolvers) - Form state management
- Zod (zod) - Schema validation for forms and API data
- Drizzle-zod - Zod integration for Drizzle ORM schemas

**Styling:**
- Tailwind CSS - Utility-first CSS framework
- class-variance-authority - Type-safe component variant management
- clsx & tailwind-merge - Class name utilities

**Data Fetching:**
- TanStack React Query - Server state management and caching

**Database & ORM:**
- Drizzle ORM (drizzle-orm) - Type-safe SQL ORM
- @neondatabase/serverless - Serverless PostgreSQL driver
- connect-pg-simple - PostgreSQL session store (included but not actively used)

**Development Tools:**
- TypeScript - Type safety across the stack
- ESBuild - Production bundling for server code
- Vite plugins for Replit integration (error overlay, cartographer, dev banner)

**Utilities:**
- date-fns - Date manipulation and formatting
- nanoid - Unique ID generation