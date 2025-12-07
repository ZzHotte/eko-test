# EkoEarn Platform - Replit Configuration

## Overview

EkoEarn is a comprehensive sustainability platform that gamifies environmental action through tracking, rewards, and community engagement. The platform serves multiple user types including individuals, businesses, governments, and educational institutions, with specialized dashboards and features for each.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Full-Stack TypeScript Application
- **Frontend**: React with TypeScript, Vite build system
- **Backend**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Real-time**: WebSocket for live chat and notifications
- **Styling**: Tailwind CSS with shadcn/ui components

### Application Structure
```
client/          # React frontend application
server/          # Express.js backend API
shared/          # Shared TypeScript schemas and types
migrations/      # Database migration files
uploads/         # File storage for video uploads
```

## Key Components

### Frontend Architecture
- **Component Library**: shadcn/ui with Radix UI primitives
- **State Management**: React Query for server state, React Context for user data
- **Routing**: Wouter for client-side routing
- **Animation**: Framer Motion for smooth transitions
- **UI Framework**: Responsive design with mobile-first approach

### Backend Architecture
- **API Structure**: RESTful endpoints with modular routing
- **Database Layer**: Drizzle ORM with type-safe queries
- **File Handling**: Multer for video uploads with validation
- **Real-time Communication**: WebSocket server for live features
- **External Integrations**: OpenAI API, Stripe payments, SendGrid emails

### Core Features
1. **EcoMirror**: Camera-based environmental impact analysis using OpenAI Vision API
2. **Action Tracking**: GPS and photo verification for eco-actions
3. **Gamification**: Points, achievements, and eco-coin rewards system
4. **Video Platform**: Educational content with upload and interaction features
5. **Marketplace**: Sustainable product marketplace with dual payment (USD/eco-coins)
6. **Community System**: Location-based communities with challenges
7. **Multi-tenant Dashboards**: Specialized interfaces for different user types

## Data Flow

### User Journey
1. **Onboarding**: User type selection determines dashboard and feature access
2. **Action Tracking**: Users log eco-actions with verification (GPS/photo/manual)
3. **Reward System**: Actions generate points and eco-coins based on environmental impact
4. **Community Engagement**: Users join location-based communities and challenges
5. **Marketplace Interaction**: Eco-coins can purchase sustainable products

### Data Processing
- Environmental impact calculations use standardized CO2 equivalents
- Real-time updates via WebSocket for live features
- Achievement system tracks cumulative progress across all actions
- Leaderboards aggregate user performance metrics

## External Dependencies

### Required API Keys
- `OPENAI_API_KEY`: Powers EcoMirror vision analysis and Leafy chat assistant
- `STRIPE_SECRET_KEY` & `VITE_STRIPE_PUBLIC_KEY`: Payment processing
- `SENDGRID_API_KEY`: Email invitations and notifications
- `DATABASE_URL`: PostgreSQL connection string

### Third-party Services
- **Neon Database**: Serverless PostgreSQL hosting
- **OpenAI**: Vision API for object recognition, GPT for chat assistance
- **Stripe**: Payment processing for marketplace transactions
- **SendGrid**: Transactional email service

### Key Libraries
- **Frontend**: React Query, Framer Motion, React Hook Form, Zod validation
- **Backend**: Drizzle ORM, Multer, WebSocket, Express
- **UI**: Tailwind CSS, Radix UI, Lucide React icons

## Deployment Strategy

### Development Setup
- Vite dev server with hot reload for frontend
- tsx for TypeScript execution in development
- Concurrent client and server development

### Production Build
- Vite builds optimized client bundle
- esbuild compiles server to ESM format
- Static file serving for uploaded videos
- Environment-based configuration

### Database Management
- Drizzle Kit for schema migrations
- Push-based deployment with `db:push` command
- Schema definitions in shared directory for type safety

### Scaling Considerations
- WebSocket horizontal scaling planned
- File upload optimization for larger video files
- Database indexing for performance at scale
- CDN integration for static assets

## Recent Changes (January 2025)

### Scope 3 Emissions Integration
- **Date**: January 23, 2025
- **Status**: Successfully completed and deployed
- **Changes Made**:
  - Integrated comprehensive Scope 3 emissions tracking into Education Dashboard
  - Created database schema following GHG Protocol standards (15 categories)
  - Built real-time data visualization with UN SDG alignment indicators
  - Added category-specific data entry forms for emissions tracking
  - Populated database with authentic sample data for demonstration
  - Added new tab "Scope 3 Emissions" to Education Dashboard interface

### Database Schema Extensions
- **scope3_categories**: GHG Protocol compliant emissions categories
- **scope3_entries**: User submissions with calculated CO2e values
- **departments**: Organizational structure for engagement tracking
- Dashboard API endpoints for real-time analytics

## Notable Implementation Details

### Scope 3 Emissions Tracking
- GHG Protocol compliant categorization (15 standard categories)
- Automated CO2e calculations based on input data and emission factors
- UN SDG alignment tracking for sustainability goals
- Department-level engagement analytics
- Real-time dashboard with charts and metrics

### Environmental Impact Calculations
- Standardized CO2 equivalent formulas
- Distance-based calculations for transport actions
- Configurable emission factors per action type
- Scope 3 specific calculations for purchased goods, business travel, waste, etc.

### Verification System
- GPS tracking for location-based actions
- Photo upload with OpenAI analysis
- Manual verification for specific action types

### Real-time Features
- WebSocket connections for live chat
- Community activity notifications
- Challenge progress updates
- Scope 3 dashboard with live data visualization

### Multi-tenant Architecture
- User type determines available features
- Role-based dashboard rendering
- Scalable for different organization sizes
- Education-specific Scope 3 tracking capabilities