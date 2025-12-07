# System Architecture
- **Frontend**: React + TypeScript (Vite)
- **Backend**: Node.js
- **Database**:NeonDB (Postgres serverless)
- **Deployment**: Replit
- **Collaboration Tools**: GitHub Projects, Wiki
![Alt text](https://res.cloudinary.com/dxkdexo4w/image/upload/v1759064920/wenqi/capstone/architecture_lr0y0y.png)

# API Documentation

### Authentication & User Management
- **POST** `/api/auth/register` - User registration with role assignment
- **POST** `/api/auth/login` - User authentication with session management
- **POST** `/api/auth/logout` - Session termination
- **GET** `/api/auth/sso/google` - Google OAuth integration
- **POST** `/api/auth/forgot-password` - Password reset initiation
- **POST** `/api/auth/reset-password` - Password reset completion

### User Operations
- **GET** `/api/users` - Retrieve all users (admin)
- **GET** `/api/users/:id` - Get user profile by ID
- **POST** `/api/users` - Create new user account
- **PUT** `/api/users/:id` - Update user profile
- **GET** `/api/users/email/:email` - Find user by email

### Carbon Emission Calculator
- **GET** `/api/scope3/categories` - Get available Scope 3 emission categories
- **GET** `/api/scope3/categories/config` - Get category configurations with emission factors
- **POST** `/api/scope3/entries` - Submit new emission data entry
- **GET** `/api/scope3/entries/:userId` - Get user's emission entries
- **GET** `/api/scope3/sdg-goals` - Get SDG goals mapping for visualization
- **GET** `/api/scope3/dashboard/:userId` - Get aggregated dashboard data

### ESG Visualization & Reporting
- **GET** `/api/scope3/emission-factors` - Get emission factor database
- **GET** `/api/scope3/departments` - Get department-wise emissions
- **GET** `/api/scope3/trends/:userId` - Get emission trends over time
- **POST** `/api/scope3/validate` - Validate emission calculations
- **GET** `/api/scope3/reports/:userId` - Generate ESG reports

### Challenge Creation & Management
- **GET** `/api/challenges/types` - Get available challenge types
- **GET** `/api/challenges` - List all challenges
- **POST** `/api/challenges` - Create new challenge
- **GET** `/api/challenges/:id` - Get challenge details
- **POST** `/api/challenges/:id/join` - Join a challenge
- **GET** `/api/challenges/user/:userId` - Get user's challenges
- **PUT** `/api/challenges/:id/progress` - Update challenge progress

### Eco-Coins & Rewards
- **GET** `/api/eco-coins/balance/:userId` - Get user's eco-coin balance
- **GET** `/api/eco-coins/transactions/:userId` - Get transaction history
- **POST** `/api/eco-coins/earn` - Award eco-coins for actions
- **POST** `/api/eco-coins/redeem` - Redeem eco-coins with partners

### Additional Features
- **GET** `/api/actions/:userId` - Get user's sustainability actions
- **POST** `/api/actions` - Record new sustainability action
- **GET** `/api/leaderboard` - Get user leaderboard
- **GET** `/api/achievements/:userId` - Get user achievements
- **POST** `/api/contact-admin` - Contact system administrators

---

# Database Documentation

![Alt text](https://res.cloudinary.com/dxkdexo4w/image/upload/v1759065790/wenqi/capstone/db_pd3n8q.png)

### Core Tables

#### Users & Authentication
- **`users`** - User profiles with role-based access (ADMIN, STAFF, STUDENT, CITIZEN)
- **`sessions`** - User session management with expiration
- **`password_reset_tokens`** - Secure password reset functionality
- **`institutions`** - Organization/institution management with SAML SSO support

#### Carbon Emissions & ESG
- **`scope3_categories`** - GHG Protocol Scope 3 emission categories
- **`scope3_entries`** - User-submitted emission data with calculations
- **`scope3_emission_factors`** - EPA/DEFRA/NGER emission factors database
- **`departments_table`** - Department-wise emission tracking
- **`organizations`** - Organization profiles for enterprise users

#### Challenges & Gamification
- **`challenges`** - Sustainability challenges with SDG alignment
- **`user_challenges`** - User participation and progress tracking
- **`actions`** - Individual sustainability actions with CO2 calculations
- **`achievements`** - User achievement system
- **`achievement_unlocks`** - Achievement unlocking with rewards

#### Eco-Economy
- **`eco_coin_transactions`** - Eco-coin transaction history
- **`partners`** - Partner organizations for eco-coin redemption
- **`marketplace_items`** - User-to-user eco-coin marketplace

#### Content & Social
- **`videos`** - User-generated sustainability content
- **`video_comments`** - Video interaction system
- **`video_interactions`** - Engagement tracking with eco-coin rewards
- **`ekoverse_worlds`** - Virtual sustainability worlds
- **`ekoverse_elements`** - 3D elements in virtual worlds
- **`ekoverse_interactions`** - User interactions in virtual environments




### Data Relationships
- Users can belong to institutions and organizations
- Challenges link to SDG goals and emission categories
- Actions contribute to user statistics and eco-coin earnings
- Scope 3 entries are validated against emission factor databases
- Virtual worlds reflect real-world sustainability actions

# Key Features
- **Role-based Access Control** - Multi-tier user roles with appropriate permissions
- **Scope 3 Compliance** - Full GHG Protocol Scope 3 categories with EPA/DEFRA/NGER factors
- **SDG Integration** - United Nations Sustainable Development Goals mapping
- **Gamification** - Points, achievements, leaderboards, and eco-coin rewards
- **Enterprise Ready** - SAML SSO, department management, and audit logging
- **Real-time Calculations** - Dynamic CO2 emission calculations with validation
- **Social Features** - Video sharing, virtual worlds, and community challenges
