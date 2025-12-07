# Authentication & Authorization Architecture

## Overview

This document provides a comprehensive analysis of the authentication and authorization control mechanisms in the EkoEarn platform.

---

## 1. Session Management Mechanism

### JWT Token + HTTP-only Cookie

The system uses JWT (JSON Web Token) stored in HTTP-only cookies for session management:

**Session Token Creation**:

```typescript
export function signSession(payload: object, maxAgeMs: number) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: Math.floor(maxAgeMs / 1000) });
}

export function verifySession(token: string) {
  return jwt.verify(token, JWT_SECRET) as any;
}
```

**Key Features**:
- JWT tokens are stored in HTTP-only cookies to prevent XSS attacks
- Session tokens are created during login, containing user ID and email
- Token expiration: 7 days if "Remember Me" is selected, otherwise 2 hours

**Implementation**:

```typescript
await onAuthSuccess(u.id);
const maxAgeMs = remember ? 1000 * 60 * 60 * 24 * 7 : 1000 * 60 * 60 * 2;
const token = signSession({ sub: u.id, email: u.email }, maxAgeMs);

res.cookie("session", token, {
  httpOnly: true,
  secure: IS_PROD,
  sameSite: "lax",
  maxAge: maxAgeMs,
  path: "/",
  domain: undefined
});
```

---

## 2. Frontend Permission Control (Three-Layer Guard System)

### Layer 1: AuthGuard (Authentication Check)

Checks if the user is logged in:

**Location**: `src/client/src/components/AuthGuard.tsx`

```typescript
export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = React.useContext(AuthContext);
  const [_, nav] = useLocation();

  React.useEffect(() => {
    if (!loading && !user) nav("/login");
  }, [user, loading, nav]);

  if (loading) return <div className="p-6 text-sm text-muted-foreground">Checking session...</div>;
  if (!user) return null; // redirecting

  return <>{children}</>;
}
```

**Functionality**:
- Redirects unauthenticated users to `/login`
- Shows loading state while checking session
- Only renders children if user is authenticated

### Layer 2: RoleGuard (Role Check)

Checks if user role is `UNASSIGNED`:

**Location**: `src/client/src/components/RoleGuard.tsx`

```typescript
export default function RoleGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = React.useContext(AuthContext);
  const [location, nav] = useLocation();

  React.useEffect(() => {
    // Only redirect if user is on a role-protected page and has UNASSIGNED role
    if (!loading && user && user.role === "UNASSIGNED") {
      // Check if user is on a role-protected page
      const roleProtectedPaths = ['/dashboard', '/education'];
      if (roleProtectedPaths.some(path => location.startsWith(path))) {
        console.log("User has UNASSIGNED role and is on role-protected page, redirecting...");
        nav("/contact-admin");
      }
    }
  }, [user, loading, nav, location]);

  if (loading) {
    return <div className="p-6 text-sm text-muted-foreground">Checking role assignment...</div>;
  }

  // If user is not logged in, let AuthGuard handle it
  if (!user) {
    return null;
  }

  // If user has UNASSIGNED role, redirect to contact-admin
  if (user.role === "UNASSIGNED") {
    return null; // Will redirect via useEffect
  }

  return <>{children}</>;
}
```

**Functionality**:
- Redirects users with UNASSIGNED role to `/contact-admin`
- Only applies to role-protected paths (`/dashboard`, `/education`)
- Allows other authenticated users to proceed

### Layer 3: AdminGuard (Administrator Check)

Only allows users with ADMIN role to access:

**Location**: `src/client/src/components/AdminGuard.tsx`

```typescript
export default function AdminGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = React.useContext(AuthContext);
  const [location, nav] = useLocation();

  React.useEffect(() => {
    // Only redirect if user is on an admin route and not an admin
    if (!loading && user && user.role !== "ADMIN" && location.startsWith("/admin")) {
      nav("/dashboard");
    }
  }, [user, loading, nav, location]);

  if (loading) return <div className="p-6 text-sm text-muted-foreground">Checking admin access...</div>;
  if (!user || user.role !== "ADMIN") return null; // redirecting

  return <>{children}</>;
}
```

**Functionality**:
- Only renders children if user has ADMIN role
- Redirects non-admin users to `/dashboard` when accessing admin routes
- Provides loading state during permission check

---

## 3. Backend Permission Control

### requireAdmin Middleware

All `/api/admin/*` routes use this middleware for permission verification:

**Location**: `src/server/utils/guards.ts`

```typescript
export async function requireAdmin(req: any, res: any, next: any) {
  try {
    const token = req.cookies?.session;
    if (!token) return res.status(401).end();

    const p = verifySession(token);
    const userId = parseInt(p.sub);
    const u = (await db.select().from(users).where(eq(users.id, userId)))[0];

    if (!u || u.role !== "ADMIN") return res.status(403).end();

    req.adminId = u.id;
    next();
  } catch {
    return res.status(401).end();
  }
}
```

**Process**:
1. Extracts session token from cookies
2. Verifies token using `verifySession()`
3. Queries user from database using user ID
4. Checks if user role is ADMIN
5. Attaches `adminId` to request object for audit logging
6. Returns 401 if no token, 403 if not admin, or proceeds to next middleware

**Usage in Admin Routes**:

**Location**: `src/server/routes/admin.ts`

```typescript
const router = Router();
router.use(requireAdmin); // All routes in this router require admin access
```

---

## 4. User Role System

### Supported Roles

Roles are defined in the database schema:

**Location**: `src/shared/schema.ts`

```typescript
role: userRole("role").notNull().default("UNASSIGNED")
```

**Available Roles**:
- `ADMIN`: Platform administrator with access to admin panel
- `STAFF`: Institutional staff member
- `STUDENT`: Student user
- `CITIZEN`: Citizen user
- `UNASSIGNED`: Unassigned role, requires contacting administrator

**Valid Role Values**:

```typescript
const validRoles = ['ADMIN', 'STAFF', 'STUDENT', 'CITIZEN', 'UNASSIGNED'] as const;
```

---

## 5. Authentication Flow

### Login Process

1. User submits email and password
2. Backend validates password using bcrypt comparison
3. Checks account lockout status (failed attempts, lock duration)
4. Creates JWT session token with user ID and email
5. Sets HTTP-only cookie with session token
6. Returns user information including role and institution data

**Login Endpoint**: `POST /api/auth/login`

**Response**:

```json
{
  "ok": true,
  "user": {
    "id": 1,
    "email": "user@example.com",
    "username": "username",
    "role": "ADMIN",
    "institutionType": "EDUCATION",
    "institutionId": "uuid",
    "institutionName": "University Name"
  }
}
```

### Session Verification Flow

**Endpoint**: `GET /api/auth/me`

**Process**:
1. Extracts session token from cookies
2. Verifies token using JWT verification
3. Queries user from database
4. Checks if user exists and is active (`statusActive`)
5. Hydrates institution data if user has `institutionId`
6. Returns user information with role and institution details

**Implementation**:

```typescript
const t = req.cookies?.session as string | undefined;
if (!t) {
  return res.status(401).json({
    error: "No session token",
    code: "NO_TOKEN"
  });
}

try {
  const p = verifySession(t);
  const userId = parseInt(p.sub);
  const u = (await db.select().from(users).where(eq(users.id, userId)))[0];

  if (!u || !u.statusActive) {
    return res.status(401).json({
      error: "User not found or inactive",
      code: "USER_NOT_FOUND"
    });
  }

  // hydrate role & institution
  const inst = u.institutionId ?
    (await db.select().from(institutions).where(eq(institutions.id, u.institutionId)))[0] :
    null;

  res.json({
    id: u.id,
    email: u.email,
    username: u.username,
    role: u.role,
    institutionType: u.institutionType ?? inst?.type ?? null,
    institutionId: u.institutionId ?? null,
    institutionName: inst?.name ?? null
  });
} catch (error) {
  console.error("Session verification error:", error);
  res.status(401).json({
    error: "Invalid session",
    code: "INVALID_SESSION"
  });
}
```

---

## 6. Security Measures

### 1. Account Lockout
- Multiple failed login attempts trigger account lockout
- Lock duration increases with repeated failures
- Unlock email sent when account is locked

### 2. Rate Limiting
- Login endpoints use rate limiting (max 5 attempts per 15 minutes)
- OAuth endpoints have separate rate limits (max 10 attempts per 15 minutes)

**Implementation**:

```typescript
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 attempts per windowMs
  message: 'Too many authentication attempts, please try again after 15 minutes.',
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true, // Don't count successful requests
});
```

### 3. JWT Secret Validation
- Validates `JWT_SECRET` strength at startup
- Requires minimum 32 characters
- Rejects common weak secrets

### 4. CSRF Protection
- OAuth uses signed state parameters
- State includes timestamp and signature
- State expires after 10 minutes

### 5. Audit Logging
- All admin operations are logged to `adminAuditLogs` table
- Logs include admin ID, action type, target user, and details
- Supports compliance and security auditing

---

## 7. Route Protection Examples

### Frontend Route Structure

**Location**: `src/client/src/App.tsx`

```jsx
{/* Protected user routes */}
<AuthGuard>
  <RoleGuard>
    <Route path="/dashboard" component={Dashboard} />
    <Route path="/indv-dashboard" component={IndividualDashboard} />
    <Route path="/bus-dashboard" component={BusinessDashboard} />
    <Route path="/gov-dashboard" component={GovernmentDashboard} />
    <Route path="/edu-dashboard" component={EducationDashboardPage} />
    <Route path="/education" component={Dashboard} />
  </RoleGuard>

  <Route path="/account-settings" component={AccountSettings} />
  <Route path="/set-password" component={SetPassword} />
  <Route path="/profile" component={Profile} />
  {/* ... other routes ... */}

  {/* Admin-only routes */}
  <AdminGuard>
    <Route path="/admin/users" component={AdminUsers} />
    <Route path="/admin/institutions" component={AdminInstitutions} />
    <Route path="/admin/audit-logs" component={AdminAuditLogs} />
  </AdminGuard>
</AuthGuard>
```

**Protection Levels**:
- Public routes: No guard (e.g., `/login`, `/register`)
- Authenticated routes: AuthGuard only (e.g., `/account-settings`)
- Role-protected routes: AuthGuard + RoleGuard (e.g., `/dashboard`)
- Admin routes: AuthGuard + AdminGuard (e.g., `/admin/*`)

---

## 8. Summary

### Permission Control Guarantees

The system ensures permission control through multiple layers:

1. **Frontend**: Three-layer Guard system (AuthGuard → RoleGuard → AdminGuard)
2. **Backend**: `requireAdmin` middleware verifies session and role on every request
3. **Session**: JWT tokens stored in HTTP-only cookies prevent XSS attacks
4. **Database**: Roles stored in user table, verified on each request
5. **Security**: Account lockout, rate limiting, CSRF protection, audit logging

### Current Limitations

1. **No Institutional Admin Role**: Only platform-level ADMIN role exists, no institution-specific admin role
2. **No Institution-Based Permission Isolation**: All ADMIN users can access all institution data
3. **No Fine-Grained Permissions**: Cannot restrict admins to only manage users within their own institution

### Recommendations for Future Enhancement

1. **Institutional Admin Role**: Implement `INSTITUTION_ADMIN` role with limited scope
2. **Institution-Based Access Control**: Add middleware to filter data by `institutionId`
3. **Role-Based Access Control (RBAC)**: Implement fine-grained permissions for different operations
4. **Permission Matrix**: Define specific permissions for each role (read, write, delete, etc.)

---

## Appendix: File Locations

### Frontend Components
- `src/client/src/components/AuthGuard.tsx` - Authentication guard
- `src/client/src/components/RoleGuard.tsx` - Role-based guard
- `src/client/src/components/AdminGuard.tsx` - Admin-only guard
- `src/client/src/context/AuthContext.tsx` - Authentication context provider
- `src/client/src/App.tsx` - Route definitions with guards

### Backend Components
- `src/server/utils/session.ts` - JWT session management
- `src/server/utils/guards.ts` - Backend permission middleware
- `src/server/routes/auth.ts` - Authentication routes
- `src/server/routes/admin.ts` - Admin routes (protected by requireAdmin)
- `src/server/services/authService.ts` - Authentication service (lockout, etc.)

### Schema
- `src/shared/schema.ts` - User role definitions and database schema