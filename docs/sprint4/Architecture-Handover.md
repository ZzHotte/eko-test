### **3. System Architecture, API, and Database Overview**

This section provides a comprehensive technical reference for the EkoEarn platform's architecture, enabling incoming developers to quickly navigate the codebase and understand system integration points. It maps each functional feature to its implementation across the frontend, backend, and database layers, documents the complete API surface, and explains the data flow from user interaction to persistence and visualization. This documentation serves as the primary technical handover resource for continuing development work.Retry


#### 1. Mapping by Functionality Area

This section maps each delivered functional area to its corresponding frontend components, backend API routes, and database tables, providing a clear technical roadmap for future developers.


| Functionality | Frontend Component | Backend Route | DB Table |
| --- | --- | --- | --- |
| User Authentication | `pages/login.tsx`<br>`pages/signup.tsx` | `POST /api/auth/login`<br>`POST /api/auth/register`<br>`GET /api/auth/me` | `users`<br>`sessions`<br>`password_reset_tokens` |
| Google OAuth SSO with Enhanced Security | `context/AuthContext.tsx`<br>`pages/login.tsx` | `GET /api/auth/sso/google`<br>`GET /api/auth/sso/google/callback` | `users`<br>`institutions`<br>`sessions` |
| Scope3 Emission Calculator | `components/scope3-entry/scope3-entry-form.tsx`<br>`components/scope3-dashboard.tsx` | `POST /api/scope3/entries`<br>`GET /api/scope3/dashboard/co2-reduction`<br>`GET /api/scope3/categories` | `scope3_entries`<br>`scope3_categories`<br>`scope3_emission_factors` |
| Challenge Creation Module | `components/create-challenge-form.tsx`<br>`pages/dashboard/EducationDashboard.tsx` | `POST /api/challenges`<br>`PUT /api/challenges/:id`<br>`POST /api/challenges/:id/join-by-emails` | `challenges`<br>`user_challenges` |
| Institution Notification System | `pages/dashboard/EducationDashboard.tsx`<br>`components/esg-report-generator.tsx` | `POST /api/notifications`<br>`GET /api/notifications/user/:userId`<br>`POST /api/notifications/user/:userId/read/:notificationId` | `notifications`<br>`notification_user_status` |
| Emission and ESG Overview | `pages/dashboard/EducationDashboard.tsx`<br>`components/esg-report-generator.tsx` | `GET /api/reports/esg/pdf`<br>`GET /api/reports/esg/csv`<br>`GET /api/scope3/dashboard/co2-reduction` | `scope3_entries`<br>`scope3_categories` |
| Sustainability Challenge Visualization | `pages/progress.tsx`<br>`components/globe-progress.tsx` | `GET /api/actions/:userId`<br>`POST /api/actions`<br>`POST /api/actions/:actionId/complete` | `actions`<br>`achievements`<br>`users` |
| Sector-Adaptive Dashboard | `pages/dashboard/IndividualDashboard.tsx`<br>`pages/dashboard/BusinessDashboard.tsx`<br>`pages/dashboard/GovernmentDashboard.tsx`<br>`pages/dashboard/EducationDashboard.tsx` | `GET /api/auth/me`<br>`GET /api/challenges`<br>`GET /api/users` | `users`<br>`challenges`<br>`institutions` |
| Receipt Evidence Upload | `components/scope3-entry/evidence-upload-toggle.tsx` | `POST /api/scope3/scope3-evidence`<br>`GET /api/scope3/evidence/:id` | `scope3_evidence` |

---

#### 2. System Architecture

The platform follows a three-tier architecture with clear separation between presentation, business logic, and data persistence layers. The architecture supports OAuth-based authentication, multi-framework emission calculations, and real-time challenge tracking across three institution types.

| Layer | Responsibilities | Key Modules / Files |
| --- | --- | --- |
| **Frontend (React + Vite)** | User experience, form handling, dashboards, OAuth token handling, evidence uploads | `src/client/src/pages` (dashboard/*.tsx, login.tsx), shared UI in `components/*`, global state via `context/AuthContext.tsx`, API hooks with `@tanstack/react-query` |
| **Backend (Express + Passport)** | REST API, authentication flows, Scope 3 calculations, challenge orchestration, notifications, ESG reporting, file processing | Route handlers in `src/server/routes/*.ts` (auth.ts, scope3.ts, challenge.ts, notification.ts, reports.ts, eco-coins.ts, videos.ts, ekoverse.ts, admin.ts, leafy.ts), core setup in `src/server/index.ts` & `routes.ts`, background services in `src/server/services/*` |
| **Database (PostgreSQL via Drizzle ORM)** | Persistent storage for users, sessions, Scope 3 data, challenges, notifications, eco-coin ledger, media metadata | Schema defined in `src/shared/schema.ts`, migrations under `src/server/db/migrations`, access via `src/server/db.ts` & `storage.ts` |
| **Cloud / External Services** | OAuth provider, evidence storage, transactional email, real-time collaboration, payments | Google OAuth (`passport-google-oauth20` in `routes/auth.ts`), Cloudinary evidence uploads (`services/imageUploadService.ts`), email delivery (`email.ts`), WebSocket bridge (`websocket.ts`), Stripe payments (`routes/eco-coins.ts`), optional OpenAI integrations (`leafy.ts`, `eco-mirror.ts`) |

![image](https://res.cloudinary.com/dxkdexo4w/image/upload/v1762701198/wenqi/capstone/diagram-export-10-11-2025-02_10_39_mlmmtn.png)

**Data Flow Overview:**

1. **User Input**: Users interact with React forms such as `components/scope3-entry/scope3-entry-form.tsx`, `components/create-challenge-form.tsx`, or authentication pages. Form submissions trigger fetch/react-query calls to Express endpoints (e.g., `/api/scope3/entries`, `/api/challenges`, `/api/auth/login`).

2. **Calculation & Business Logic**: The Express layer validates payloads with Zod (`routes/scope3.ts`, `routes/challenge.ts`) and delegates to domain services. Scope 3 requests invoke modular calculators in `services/scope3calc.ts`, Challenge actions rely on transactional helpers in `storage.ts`, and eco-coin flows route through Stripe or ledger utilities.

3. **Persistence & Event Handling**: Drizzle persists structured data into PostgreSQL tables declared in `shared/schema.ts`. Supporting artifacts (evidence images, videos) are streamed to Cloudinary or stored under `/uploads`, with metadata rows linked back to core tables.

4. **Dashboard & Visualization Feedback**: Aggregated datasets feed reporting endpoints (`/api/scope3/dashboard/*`, `/api/reports/esg/*`, `/api/leaderboard`). The frontend dashboards (`pages/dashboard/*.tsx`, `components/scope3-dashboard.tsx`, `components/globe-progress.tsx`) consume these APIs to render charts, tables, and ESG exports, completing the loop from user input to visual insight.

---

#### 3. Database Schema

The database schema establishes relationships between users, institutions, emissions data, challenges, and supporting features. Key tables and their relationships are summarized below:

| Table | Key Fields | Relationships |
| --- | --- | --- |
| `users` | id, email, username, role, ecoCoins, institutionId, statusActive, cumulative impact totals | `institutionId` → `institutions.id`, `organizationId` → `organizations.id`; parent for `actions`, `achievements`, `sessions`, `user_challenges`, `notifications`, `eco_coin_transactions`, `videos`, `ekoVerseWorlds` |
| `institutions` | id (UUID), name, type, emailDomains[], ssoEnabled, autoEnrollEnabled | Referenced by `users.institutionId`; linked to SSO flows (`/api/saml/*`, Google domain matching) |
| `organizations` | id, name, type, location, verified | Optional parent for `users.organizationId`; used for enterprise reporting alignment |
| `sessions` | id (UUID), userId, expiresAt | `userId` → `users.id`; JWT-issued session tracker for auth flows |
| `password_reset_tokens` | id, userId, tokenHash, expiresAt, used | Enables password reset lifecycle for users; `userId` → `users.id` |
| `actions` | id, userId, type, points, co2Saved, completed, completedAt | `userId` → `users.id`; feeds progress dashboards and eco-coin awards |
| `achievements` | id, userId, type, unlockedAt | `userId` → `users.id`; stores achievement badges unlocked via actions/challenges |
| `achievement_unlocks` | id, userId, achievementType, xpEarned, coinsEarned, unlockedAt, notified | Detailed log per unlock; `userId` → `users.id` |
| `challenges` | id, title, type, startDate, endDate, targetValue, points, createdBy, status, validationType | `createdBy` → `users.id`; root entity for institutional/community challenges |
| `user_challenges` | id, userId, challengeId, joinedAt, progress, status, rewardsClaimed | Junction between users and challenges |
| `notifications` | id, title, message, audienceType, adminId, createdAt | `adminId` → `users.id`; broadcast metadata for institution messaging |
| `notification_user_status` | id, notificationId, userId, status, readAt | Links delivered notifications to recipients; `notificationId` → `notifications.id`, `userId` → `users.id` |
| `scope3_categories` | id, name, description, inputFields (JSON), formula, sdgGoals, active | Static/managed catalogue powering Scope 3 forms |
| `scope3_entries` | id, userId, categoryId, department, inputData (JSON), calculatedCo2e, relatedSdgs, evidenceId, submittedAt | `userId` → `users.id`, `categoryId` → `scope3_categories.id`, `evidenceId` → `scope3_evidence.id`; core Scope 3 ledger |
| `scope3_evidence` | id, submitterName, submitterEmail, imageUrls, uploadedAt | Stores proof bundles; referenced by `scope3_entries.evidenceId` |
| `scope3_emission_factors` | id, scope3Category, method, itemName, epa2024Factor, defra2023Factor, nger2024Factor | Lookups consumed by calculator services; linked logically to `scope3_entries` via category/method/item keys |
| `departments_table` | id, name, organizationId, userCount, isActive | Department metadata for reporting; `organizationId` → `organizations.id` (optional) |
| `eco_coin_transactions` | id, userId, type, amount, co2Saved, partnerCode, marketplaceItemId, description, createdAt | `userId` → `users.id`; optional links to `marketplace_items` or `partners`; drives wallet ledger |
| `partners` | id, code, name, conversionRate, active, minRedemption, maxRedemption | Referenced by transactions via partnerCode |
| `marketplace_items` | id, sellerId, title, priceInCoins, imageUrl, status, createdAt | `sellerId` → `users.id`; appears in marketplace views and eco-coin commerce flows |
| `videos` | id, userId, title, videoUrl, thumbnailUrl, duration, views, likes, status, moderationFlags, createdAt | `userId` → `users.id`; media hub entries tied to uploads |
| `video_comments` | id, videoId, userId, content, createdAt | `videoId` → `videos.id`, `userId` → `users.id` |
| `video_interactions` | id, videoId, userId, type, ecoCoinsEarned, createdAt | Rewards watch/like/comment; `videoId` → `videos.id`, `userId` → `users.id` |
| `ekoVerseWorlds` | id, userId, name, worldState, worldLevel, isPublic, timestamps | `userId` → `users.id`; base world state for EkoVerse feature |
| `ekoVerseElements` | id, worldId, type, position, scale, rotation, state, createdAt | `worldId` → `ekoVerseWorlds.id`; stores 3D scene elements |
| `ekoVerseInteractions` | id, worldId, userId, type, details, createdAt | Links visitors to worlds; `worldId` → `ekoVerseWorlds.id`, `userId` → `users.id` |
| `admin_audit_logs` | id (UUID), adminId, action, targetUserId, details (JSON), createdAt | `adminId` → `users.id`, `targetUserId` → `users.id` (nullable); captures admin operations |

![image](https://res.cloudinary.com/dxkdexo4w/image/upload/v1759065790/wenqi/capstone/db_pd3n8q.png)

**Note**: Enumerations (`institution_type`, `user_role`) underpin type-safe fields. All foreign keys and relationships are declared via Drizzle's foreignKey helpers or enforced logically in services when cross-table linkage uses natural keys (e.g., partner codes, Scope 3 factor lookups).

---

#### 4. API Overview

The following table catalogs all API endpoints implemented in the platform, organized by functional area:

| Endpoint | Method | Purpose | Linked Functionality |
| --- | --- | --- | --- |
| `/api/auth/register` | POST | Create a password-based user account and start a session | User Authentication |
| `/api/auth/login` | POST | Authenticate user credentials and issue the session cookie | User Authentication |
| `/api/auth/me` | GET | Return the current authenticated user profile and role context | User Authentication |
| `/api/auth/logout` | POST | Clear the session cookie and terminate the active login | User Authentication |
| `/api/auth/config` | GET | Expose Google OAuth setup flags for client-side toggles | User Authentication |
| `/api/auth/lockout-status/:email` | GET | Inspect remaining lock duration and failed attempts for an email | User Authentication |
| `/api/auth/check-default-password` | GET | Detect if an SSO-created account still uses the bootstrap password | User Authentication |
| `/api/auth/demo-login` | POST | Mint a session for a predefined demo persona | User Authentication |
| `/api/auth/set-password` | POST | Replace the user's password after validating complexity | User Authentication |
| `/api/auth/forgot` | POST | Generate password reset token and dispatch recovery email | User Authentication |
| `/api/auth/reset` | POST | Validate reset token and persist a new password hash | User Authentication |
| `/api/auth/sso/google` | GET | Redirect users into Google OAuth flow with signed state | Google OAuth SSO with Enhanced Security |
| `/api/auth/sso/google/callback` | GET | Finalize Google OAuth, provision users, and mint sessions | Google OAuth SSO with Enhanced Security |
| `/api/saml/:instId/metadata` | GET | Serve per-institution SAML service provider metadata | Google OAuth SSO with Enhanced Security |
| `/api/saml/:instId/login` | GET | Initiate SAML login for the selected institution | Google OAuth SSO with Enhanced Security |
| `/api/saml/:instId/acs` | POST | Consume SAML assertions, upsert users, and set session cookie | Google OAuth SSO with Enhanced Security |
| `/api/scope3/categories` | GET | List active Scope 3 categories configured in the data store | Scope3 Emission Calculator |
| `/api/scope3/categories/config` | GET | Return static GHG protocol category definitions for the UI | Scope3 Emission Calculator |
| `/api/scope3/sdg-goals` | GET | Provide SDG goal metadata for emissions dashboards | Scope3 Emission Calculator |
| `/api/scope3/categories` | POST | Create a new custom Scope 3 category (admin only) | Scope3 Emission Calculator |
| `/api/scope3/entries` | POST | Run Scope 3 emission calculations and persist the entry | Scope3 Emission Calculator |
| `/api/scope3/entries` | GET | Filter and retrieve Scope 3 entries for reporting views | Scope3 Emission Calculator |
| `/api/scope3/evidence/:id` | GET | Fetch stored evidence bundle linked to an emission entry | Receipt Evidence Upload |
| `/api/scope3/scope3-evidence` | POST | Upload supporting receipts/images and create evidence records | Receipt Evidence Upload |
| `/api/scope3/dashboard/active-users` | GET | Return rolling daily active user counts for Scope 3 usage | Scope3 Emission Calculator |
| `/api/scope3/dashboard/co2-reduction` | GET | Provide CO₂ reduction trend data for dashboards | Scope3 Emission Calculator |
| `/api/scope3/dashboard/action-distribution` | GET | Summarize Scope 3 activity distribution by category | Scope3 Emission Calculator |
| `/api/scope3/dashboard/department-engagement` | GET | Surface departmental participation metrics | Scope3 Emission Calculator |
| `/api/scope3/departments` | GET | List departments available for Scope 3 attribution | Scope3 Emission Calculator |
| `/api/scope3/emission-factors` | GET | Retrieve emission factor catalogue across all categories | Scope3 Emission Calculator |
| `/api/scope3/emission-factors/category/:category` | GET | Look up emission factors scoped to a single category | Scope3 Emission Calculator |
| `/api/scope3/emission-factors` | POST | Add a new emission factor reference entry | Scope3 Emission Calculator |
| `/api/scope3/emission-factors/:id` | DELETE | Remove an obsolete emission factor record | Scope3 Emission Calculator |
| `/api/challenges/types` | GET | Expose predefined base and community challenge templates | Challenge Creation Module |
| `/api/challenges` | GET | List all challenges for dashboards and admin views | Challenge Creation Module |
| `/api/challenges` | POST | Create a new institution or community challenge | Challenge Creation Module |
| `/api/challenges/:id` | PUT | Update challenge metadata, schedule, or validation rules | Challenge Creation Module |
| `/api/challenges/:id/deactivate` | PATCH | Mark a challenge as inactive/expired without deleting | Challenge Creation Module |
| `/api/challenges/:id` | DELETE | Permanently remove a challenge and its memberships | Challenge Creation Module |
| `/api/challenges/:id/join` | POST | Enroll a user in a challenge instance | Challenge Creation Module |
| `/api/challenges/user/:userId` | GET | Fetch challenges joined by the specified user | Challenge Creation Module |
| `/api/challenges/:id/participants` | GET | List participants with optional status filtering | Challenge Creation Module |
| `/api/challenges/:id/progress` | PATCH | Update an individual's progress towards challenge target | Challenge Creation Module |
| `/api/challenges/:id/claim-rewards` | POST | Mark challenge rewards as collected for a user | Challenge Creation Module |
| `/api/challenges/:id/join-by-emails` | POST | Bulk enrol users into a challenge via email roster | Challenge Creation Module |
| `/api/challenges/:id/check-join/:userId` | GET | Check whether a user has already joined a challenge | Challenge Creation Module |
| `/api/notifications` | POST | Create a broadcast notification with optional email delivery | Institution Notification System |
| `/api/notifications/user/:userId` | GET | Retrieve queued notifications for a specific user | Institution Notification System |
| `/api/notifications/user/:userId/read/:notificationId` | POST | Mark a notification as read for auditing | Institution Notification System |
| `/api/reports/esg/pdf` | GET | Generate ESG/Scope 3 dataset for client-side PDF export | Emission and ESG Overview |
| `/api/reports/esg/csv` | GET | Stream ESG report data as CSV for analysts | Emission and ESG Overview |
| `/api/reports/esg/presentation` | GET | Produce an ESG PowerPoint deck for stakeholders | Emission and ESG Overview |
| `/api/actions/:userId` | GET | Provide recent eco-actions for progress visualisations | Sustainability Challenge Visualization |
| `/api/actions` | POST | Log a newly verified eco-action and calculate rewards | Sustainability Challenge Visualization |
| `/api/actions/:actionId/complete` | POST | Complete an action, award points, and trigger achievements | Sustainability Challenge Visualization |
| `/api/achievements/:userId` | GET | Return unlocked achievements for gamification views | Sustainability Challenge Visualization |
| `/api/leaderboard` | GET | Serve the global sustainability leaderboard | Sustainability Challenge Visualization |
| `/api/eco-mirror/analyze` | POST | Analyze uploaded imagery for environmental impact insights | Eco Mirror Insights |
| `/api/leafy` | POST | Chat with the Leafy sustainability assistant | Leafy AI Assistant |
| `/api/eco-coins/balance/:userId` | GET | Retrieve a user's eco-coin wallet balance | EcoCoin Rewards Marketplace |
| `/api/eco-coins/transactions/:userId` | GET | List eco-coin transactions for wallet history | EcoCoin Rewards Marketplace |
| `/api/eco-coins/award` | POST | Credit eco-coins based on CO₂ savings | EcoCoin Rewards Marketplace |
| `/api/eco-coins/redeem/partner` | POST | Redeem eco-coins against partner incentives | EcoCoin Rewards Marketplace |
| `/api/eco-coins/marketplace/purchase` | POST | Process marketplace purchases via coins or Stripe | EcoCoin Rewards Marketplace |
| `/api/eco-coins/create-payment-intent` | POST | Create Stripe payment intents for partner products | EcoCoin Rewards Marketplace |
| `/api/eco-coins/marketplace/payment-success` | POST | Finalize eco-coin balance updates after Stripe checkout | EcoCoin Rewards Marketplace |
| `/api/eco-coins/payment-success` | POST | Record partner redemption after Stripe payment success | EcoCoin Rewards Marketplace |
| `/api/eco-coins/gift` | POST | Transfer eco-coins between users as gifts | EcoCoin Rewards Marketplace |
| `/api/eco-coins/partners` | GET | List active partner programs and conversion rates | EcoCoin Rewards Marketplace |
| `/api/eco-coins/marketplace` | GET | Fetch marketplace listings available for redemption | EcoCoin Rewards Marketplace |
| `/api/eco-coins/transactions/:transactionId` | DELETE | Remove a transaction record (with ownership checks) | EcoCoin Rewards Marketplace |
| `/api/videos/upload` | POST | Upload a sustainability video and reward the creator | Sustainability Video Hub |
| `/api/videos` | GET | Fetch published videos for the media gallery | Sustainability Video Hub |
| `/api/videos/:id` | DELETE | Delete a video asset and its backing file | Sustainability Video Hub |
| `/api/ekoverse/world` | GET | Load or auto-provision the user's EkoVerse world | EkoVerse Virtual World |
| `/api/ekoverse/elements/:worldId` | GET | Retrieve elements placed within a specific world | EkoVerse Virtual World |
| `/api/ekoverse/world/:id` | PATCH | Update EkoVerse world metadata or visibility | EkoVerse Virtual World |
| `/api/ekoverse/public-worlds` | GET | Discover public worlds shared by the community | EkoVerse Virtual World |
| `/api/ekoverse/interactions/:worldId` | GET | List interaction history for a world | EkoVerse Virtual World |
| `/api/ekoverse/interaction` | POST | Record a new interaction event in a world | EkoVerse Virtual World |
| `/api/admin/users` | GET | Enumerate users with status and institution metadata | Platform Administration |
| `/api/admin/admin-emails` | GET | Fetch email directory of administrator accounts | Platform Administration |
| `/api/admin/users/:id` | PATCH | Update user role, institution, or status in bulk | Platform Administration |
| `/api/admin/users/:id/status` | PATCH | Toggle user activation without altering other fields | Platform Administration |
| `/api/admin/users/:id/role` | PATCH | Change a user's role while logging an audit entry | Platform Administration |
| `/api/admin/institutions` | GET | List institutions and SSO configuration | Platform Administration |
| `/api/admin/institutions/:id/sso` | PATCH | Enable or disable SSO for an institution | Platform Administration |
| `/api/admin/users/:id/unlock` | POST | Reset failed attempts and unlock a user account | Platform Administration |
| `/api/admin/audit-logs` | GET | Review administrative audit trail entries | Platform Administration |
| `/api/users` | GET | Retrieve all users for dashboard population | Sector-Adaptive Dashboard |
| `/api/users/:id` | GET | Fetch a single user including institution context | Sector-Adaptive Dashboard |
| `/api/users` | POST | Create a user record via administrative tooling | Sector-Adaptive Dashboard |
| `/api/users/email/:email` | GET | Look up a user by email address | Sector-Adaptive Dashboard |
| `/api/users/username/:username` | GET | Look up a user by username | Sector-Adaptive Dashboard |
| `/api/send-invitation` | POST | Email an invitation link to join a challenge or club | Platform Utilities |
| `/api/contact-admin` | POST | Send a support ticket to all admin users | Platform Utilities |
| `/api/test` | GET | Simple heartbeat endpoint for environment checks | Platform Utilities |
| `/api/debug/users` | GET | Debug endpoint listing all users and admins | Platform Utilities |