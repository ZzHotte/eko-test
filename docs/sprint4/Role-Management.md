# Role Management Guide: Adding New Roles and Managing Access

This document provides detailed instructions on how to add new roles and manage access permissions for these roles.

## 📋 Table of Contents

1. Core Files Modification Checklist
2. Detailed Modification Steps
3. Best Practices
4. Example: Adding INSTITUTION_ADMIN Role

---

## Core Files Modification Checklist

### 🔴 Required Files (When Adding New Roles)

#### 1. Database Schema Definition
* **File**: `src/shared/schema.ts`
* **Location**: userRole enum definition (around line 26-32)
* **Purpose**: Define all available user roles

#### 2. Database Migration Script
* **File**: `src/server/db/ensureSchema.ts`
* **Location**: CREATE TYPE user_role AS ENUM statement (around line 21)
* **Purpose**: Update enum type in database

#### 3. Backend Role Validation
* **File**: `src/server/routes/admin.ts`
* **Location**: validRoles constant (around line 128)
* **Purpose**: Validate role update requests

#### 4. Frontend Role Display Names
* **File**: `src/client/src/pages/account-settings.tsx`
  - **Location**: getRoleDisplayName function (around line 31-40)
  - **Purpose**: Display user-friendly role names
* **File**: `src/client/src/pages/admin/users.tsx`
  - **Location**: getRoleDisplayName function (around line 207-212)
  - **Purpose**: Role display in admin interface

#### 5. Frontend Role Selector
* **File**: `src/client/src/pages/admin/users.tsx`
* **Location**: `<SelectItem>` components (around line 359-363 and 490-494)
* **Purpose**: Allow admins to select roles

### 🟡 Files That May Need Modification (Based on New Role's Permission Requirements)

#### 6. Frontend Permission Guard Components
* **AdminGuard (Admin Permissions)**
  - **File**: `src/client/src/components/AdminGuard.tsx`
  - **Modify When**: New role also needs admin panel access
* **RoleGuard (Role Check)**
  - **File**: `src/client/src/components/RoleGuard.tsx`
  - **Modify When**: New role needs special route protection logic
* **Create New Custom Guard**
  - **Location**: `src/client/src/components/`
  - **When**: New role needs unique permission check logic

#### 7. Backend Permission Middleware
* **requireAdmin Middleware**
  - **File**: `src/server/utils/guards.ts`
  - **Modify When**: New role also needs admin permissions
* **Create New Custom Middleware**
  - **Location**: `src/server/utils/guards.ts` or new file
  - **When**: New role needs unique backend permission checks

#### 8. Route Protection Configuration
* **File**: `src/client/src/App.tsx`
* **Location**: Route definitions section (around line 72-104)
* **Purpose**: Configure route access permissions for specific roles

#### 9. Backend Route Permissions
* **File**: `src/server/routes/admin.ts` or other route files
* **Location**: Route definitions
* **Purpose**: Apply permission checks at route level

#### 10. Role Checks in Business Logic
* **Files**:
  - `src/server/routes/notification.ts` (around line 36-38)
  - `src/server/storage.ts` (around line 1369-1379)
  - `src/server/routes.ts` (around line 98)
* **Purpose**: Filter data or execute different logic based on roles

#### 11. Role Filtering in Dashboard Components
* **Files**:
  - `src/client/src/pages/dashboard/EducationDashboard.tsx`
  - `src/client/src/pages/dashboard/BusinessDashboard.tsx`
  - `src/client/src/pages/dashboard/GovernmentDashboard.tsx`
  - `src/client/src/pages/dashboard/IndividualDashboard.tsx`
* **Location**: User filtering logic (e.g., `user.role === "STUDENT"`)
* **Purpose**: Display data by role in dashboards

### 🟢 Optional Files (For Better User Experience)

#### 12. Navigation Bar Role Display
* **Files**:
  - `src/client/src/components/nav.tsx` (around line 156)
  - `src/client/src/components/top-nav.tsx` (around line 77)
* **Purpose**: Show/hide navigation items based on role

#### 13. Contact Admin Page
* **File**: `src/client/src/pages/contact-admin.tsx`
* **Location**: Role check logic (around line 23-24)
* **Purpose**: Handle users with unassigned roles

#### 14. Test Files
* **Files**:
  - `src/test/authentication-user-context.test.ts`
  - `src/test/challenge-creation-logic.test.ts`
* **Purpose**: Update test cases to include new roles

---

## Detailed Modification Steps

### Step 1: Update Database Schema

**File**: `src/shared/schema.ts`

```typescript
// Before
export const userRole = pgEnum("user_role", [
  "ADMIN",
  "STAFF",
  "STUDENT",
  "CITIZEN",
  "UNASSIGNED",
]);

// After (adding new role, e.g., INSTITUTION_ADMIN)
export const userRole = pgEnum("user_role", [
  "ADMIN",
  "INSTITUTION_ADMIN", // New role
  "STAFF",
  "STUDENT",
  "CITIZEN",
  "UNASSIGNED",
]);
```

### Step 2: Update Database Migration Script

**File**: `src/server/db/ensureSchema.ts`

```sql
-- Before
CREATE TYPE user_role AS ENUM ('ADMIN','STAFF','STUDENT','CITIZEN','UNASSIGNED');

-- After
CREATE TYPE user_role AS ENUM ('ADMIN','INSTITUTION_ADMIN','STAFF','STUDENT','CITIZEN','UNASSIGNED');
```

**Note**: If database already exists, you need to run ALTER TYPE statement:

```sql
ALTER TYPE user_role ADD VALUE 'INSTITUTION_ADMIN';
```

### Step 3: Update Backend Role Validation

**File**: `src/server/routes/admin.ts`

```typescript
// Before
const validRoles = ['ADMIN', 'STAFF', 'STUDENT', 'CITIZEN', 'UNASSIGNED'] as const;

// After
const validRoles = ['ADMIN', 'INSTITUTION_ADMIN', 'STAFF', 'STUDENT', 'CITIZEN', 'UNASSIGNED'] as const;
```

### Step 4: Update Frontend Role Display

**File**: `src/client/src/pages/account-settings.tsx`

```typescript
// Before
const getRoleDisplayName = (role: string) => {
  const roleMap: { [key: string]: string } = {
    'ADMIN': 'Administrator',
    'STAFF': 'Staff Member',
    'STUDENT': 'Student',
    'CITIZEN': 'Citizen',
    'UNASSIGNED': 'Unassigned'
  };
  return roleMap[role] || role;
};

// After
const getRoleDisplayName = (role: string) => {
  const roleMap: { [key: string]: string } = {
    'ADMIN': 'Administrator',
    'INSTITUTION_ADMIN': 'Institution Administrator', // New
    'STAFF': 'Staff Member',
    'STUDENT': 'Student',
    'CITIZEN': 'Citizen',
    'UNASSIGNED': 'Unassigned'
  };
  return roleMap[role] || role;
};
```

**Also update**: Same function in `src/client/src/pages/admin/users.tsx`

### Step 5: Update Role Selector

**File**: `src/client/src/pages/admin/users.tsx`

```jsx
// Add new option in both Select components
<SelectItem value="ADMIN">Administrator</SelectItem>
<SelectItem value="INSTITUTION_ADMIN">Institution Administrator</SelectItem> {/* New */}
<SelectItem value="STAFF">Staff Member</SelectItem>
<SelectItem value="STUDENT">Student</SelectItem>
<SelectItem value="CITIZEN">Citizen</SelectItem>
<SelectItem value="UNASSIGNED">Unassigned</SelectItem>
```

### Step 6: Create Permission Guards (If Needed)

#### Option A: Modify Existing AdminGuard to Support Multiple Roles

**File**: `src/client/src/components/AdminGuard.tsx`

```typescript
// Before
if (!user || user.role !== "ADMIN") return null;

// After (support multiple admin roles)
const adminRoles = ["ADMIN", "INSTITUTION_ADMIN"];
if (!user || !adminRoles.includes(user.role)) return null;
```

#### Option B: Create New InstitutionAdminGuard

**New File**: `src/client/src/components/InstitutionAdminGuard.tsx`

```typescript
import React from "react";
import { useLocation } from "wouter";
import { AuthContext } from "@/context/AuthContext";

export default function InstitutionAdminGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = React.useContext(AuthContext);
  const [location, nav] = useLocation();

  React.useEffect(() => {
    if (!loading && user && user.role !== "INSTITUTION_ADMIN" && location.startsWith("/institution-admin")) {
      nav("/dashboard");
    }
  }, [user, loading, nav, location]);

  if (loading) return <div className="p-6 text-sm text-muted-foreground">Checking access...</div>;
  if (!user || user.role !== "INSTITUTION_ADMIN") return null;

  return <>{children}</>;
}
```

### Step 7: Create Backend Permission Middleware (If Needed)

**File**: `src/server/utils/guards.ts`

```typescript
// New middleware
export async function requireInstitutionAdmin(req: any, res: any, next: any) {
  try {
    const token = req.cookies?.session;
    if (!token) return res.status(401).end();
    
    const p = verifySession(token);
    const userId = parseInt(p.sub);
    const u = (await db.select().from(users).where(eq(users.id, userId)))[0];
    
    // Allow both ADMIN and INSTITUTION_ADMIN
    if (!u || (u.role !== "ADMIN" && u.role !== "INSTITUTION_ADMIN")) {
      return res.status(403).end();
    }
    
    req.adminId = u.id;
    req.isInstitutionAdmin = u.role === "INSTITUTION_ADMIN";
    next();
  } catch {
    return res.status(401).end();
  }
}

// Or create a more generic permission check function
export function hasRole(user: any, allowedRoles: string[]): boolean {
  return user && allowedRoles.includes(user.role);
}

export async function requireRole(allowedRoles: string[]) {
  return async (req: any, res: any, next: any) => {
    try {
      const token = req.cookies?.session;
      if (!token) return res.status(401).end();
      
      const p = verifySession(token);
      const userId = parseInt(p.sub);
      const u = (await db.select().from(users).where(eq(users.id, userId)))[0];
      
      if (!u || !allowedRoles.includes(u.role)) {
        return res.status(403).end();
      }
      
      req.user = u;
      next();
    } catch {
      return res.status(401).end();
    }
  };
}
```

**Usage Example**:

```typescript
// In routes
import { requireRole } from "../utils/guards";

router.get("/institution/users", requireRole(["ADMIN", "INSTITUTION_ADMIN"]), async (req, res) => {
  // Route handler logic
});
```

### Step 8: Update Route Protection

**File**: `src/client/src/App.tsx`

```jsx
{/* Add new routes for institution admin */}
<AuthGuard>
  {/* Existing routes */}
  <RoleGuard>
    <Route path="/dashboard" component={Dashboard} />
    {/* ... */}
  </RoleGuard>

  {/* Institution admin routes */}
  <InstitutionAdminGuard>
    <Route path="/institution-admin/users" component={InstitutionUsers} />
    <Route path="/institution-admin/settings" component={InstitutionSettings} />
  </InstitutionAdminGuard>

  {/* Platform admin routes */}
  <AdminGuard>
    <Route path="/admin/users" component={AdminUsers} />
    {/* ... */}
  </AdminGuard>
</AuthGuard>
```

### Step 9: Update Role Checks in Business Logic

**File**: `src/server/routes/notification.ts`

```typescript
// Before
if (data.audienceType === "student") {
  audienceFilter = eq(usersTable.role, "STUDENT");
} else if (data.audienceType === "staff") {
  audienceFilter = eq(usersTable.role, "STAFF");
}

// After (if need to support new role)
if (data.audienceType === "student") {
  audienceFilter = eq(usersTable.role, "STUDENT");
} else if (data.audienceType === "staff") {
  audienceFilter = eq(usersTable.role, "STAFF");
} else if (data.audienceType === "institution_admin") {
  audienceFilter = eq(usersTable.role, "INSTITUTION_ADMIN");
}
```

### Step 10: Update Role Filtering in Dashboards

**File**: `src/client/src/pages/dashboard/EducationDashboard.tsx`

```typescript
// Before
const totalStaff = users.filter(
  (user) => (user.role || "").toString().toLowerCase() === "staff"
).length;

// After (if need to count new role)
const totalInstitutionAdmins = users.filter(
  (user) => (user.role || "").toString().toUpperCase() === "INSTITUTION_ADMIN"
).length;
```

---

## Best Practices

### 1. Role Naming Convention
- Use uppercase letters and underscores: `INSTITUTION_ADMIN`
- Maintain naming consistency and descriptiveness
- Avoid abbreviations unless industry standard

### 2. Permission Check Hierarchy
- Frontend Guard → Backend Middleware → Database Query Filtering
- Frontend Guard provides user experience (quick redirect)
- Backend Middleware provides security guarantee (must verify)
- Database queries ensure data isolation

### 3. Permission Matrix Design

Consider creating a permissions configuration file:

**New File**: `src/shared/permissions.ts`

```typescript
export const ROLE_PERMISSIONS = {
  ADMIN: {
    canManageUsers: true,
    canManageInstitutions: true,
    canViewAllData: true,
    canManageSystemSettings: true,
  },
  INSTITUTION_ADMIN: {
    canManageUsers: true, // Only within own institution
    canManageInstitutions: false,
    canViewAllData: false, // Only within own institution
    canManageSystemSettings: false,
    canManageInstitutionSettings: true,
  },
  STAFF: {
    canManageUsers: false,
    canManageInstitutions: false,
    canViewAllData: false,
    canManageSystemSettings: false,
  },
  // ... other roles
} as const;

export function hasPermission(role: string, permission: keyof typeof ROLE_PERMISSIONS.ADMIN): boolean {
  const rolePerms = ROLE_PERMISSIONS[role as keyof typeof ROLE_PERMISSIONS];
  return rolePerms?.[permission] ?? false;
}
```

### 4. Institution-Level Permission Isolation

If new role is institution-level, add institution filtering:

```typescript
// In middleware
export async function requireInstitutionAdmin(req: any, res: any, next: any) {
  // ... permission check ...
  
  // If institution admin, restrict to own institution data only
  if (u.role === "INSTITUTION_ADMIN") {
    req.allowedInstitutionId = u.institutionId;
  }
  next();
}

// In routes
router.get("/users", requireInstitutionAdmin, async (req, res) => {
  let query = db.select().from(users);
  
  // If institution admin, only return users from their institution
  if (req.allowedInstitutionId) {
    query = query.where(eq(users.institutionId, req.allowedInstitutionId));
  }
  
  const users = await query;
  res.json(users);
});
```

### 5. Test Coverage

Ensure tests are added for new roles:

```typescript
// src/test/role-permissions.test.ts
describe('INSTITUTION_ADMIN role', () => {
  it('should have access to institution admin routes', async () => {
    // Test logic
  });
  
  it('should be restricted to own institution data', async () => {
    // Test logic
  });
});
```

---

## Example: Adding INSTITUTION_ADMIN Role

### Complete Modification Checklist

- ✅ `src/shared/schema.ts` - Add INSTITUTION_ADMIN to enum
- ✅ `src/server/db/ensureSchema.ts` - Update SQL enum
- ✅ `src/server/routes/admin.ts` - Add to validRoles
- ✅ `src/client/src/pages/account-settings.tsx` - Add display name
- ✅ `src/client/src/pages/admin/users.tsx` - Add display name and selector option
- ✅ `src/client/src/components/InstitutionAdminGuard.tsx` - Create new guard component
- ✅ `src/server/utils/guards.ts` - Create or modify middleware
- ✅ `src/client/src/App.tsx` - Add route protection
- ✅ `src/server/routes/institution-admin.ts` - Create new route file (if needed)

### Database Migration Command

```sql
-- If database already exists, run:
ALTER TYPE user_role ADD VALUE 'INSTITUTION_ADMIN';
```

### Verification Steps

1. Create test user in database with role INSTITUTION_ADMIN
2. Login and verify access to institution admin routes
3. Verify cannot access platform admin routes
4. Verify can only see own institution's data
5. Run tests to ensure no existing functionality is broken

---

## 📝 Checklist

When adding new roles, use this checklist:

- [ ] Update userRole enum in `src/shared/schema.ts`
- [ ] Update SQL enum in `src/server/db/ensureSchema.ts`
- [ ] Update validRoles in `src/server/routes/admin.ts`
- [ ] Update all getRoleDisplayName functions
- [ ] Update all role selector UIs
- [ ] Create or modify permission guard components (if needed)
- [ ] Create or modify backend permission middleware (if needed)
- [ ] Update route protection configuration
- [ ] Update role checks in business logic
- [ ] Update role filtering in dashboards (if needed)
- [ ] Update navigation bar display logic (if needed)
- [ ] Add test cases
- [ ] Update documentation
- [ ] Run database migration
- [ ] Test all related functionality