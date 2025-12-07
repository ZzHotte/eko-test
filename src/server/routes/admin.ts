// server/routes/admin.ts
import { Router } from "express";
import { db } from "../db";
import { users, institutions, adminAuditLogs } from "@shared/schema";
import { eq } from "drizzle-orm";
import { requireAdmin } from "../utils/guards";
import { sendAccountUnlockEmail } from "../email";


const router = Router();
router.use(requireAdmin);


router.get("/users", async (_req, res) => {
  try {
    const rows = await db.select({ 
      id: users.id, 
      email: users.email, 
      username: users.username,
      role: users.role, 
      institutionId: users.institutionId, 
      institutionType: users.institutionType, 
      statusActive: users.statusActive, 
      failedAttempts: users.failedAttempts, 
      lockUntil: users.lockUntil,
      createdAt: users.createdAt,
      updatedAt: users.updatedAt
    }).from(users);
    
    res.json(rows);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// Get admin users email addresses
router.get("/admin-emails", async (_req, res) => {
  try {
    const adminUsers = await db.select({ 
      email: users.email,
      username: users.username
    }).from(users)
    .where(eq(users.role, "ADMIN"));
    
    res.json(adminUsers);
  } catch (error) {
    console.error("Error fetching admin emails:", error);
    res.status(500).json({ error: "Failed to fetch admin emails" });
  }
});


router.patch("/users/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id); 
    const { role, institutionType, institutionId, active } = req.body as any;
    
    console.log("Admin updating user:", { id, role, institutionType, institutionId, active });
    
    const prev = (await db.select().from(users).where(eq(users.id, id)))[0];
    
    if (!prev) {
      console.log("User not found:", id);
      return res.status(404).json({ error: "User not found" });
    }
    
    const updateData: any = {};
    if (role !== undefined) updateData.role = role;
    if (institutionType !== undefined) {
      // Handle null or empty string for institutionType
      updateData.institutionType = institutionType === null || institutionType === '' ? null : institutionType;
    }
    if (institutionId !== undefined) updateData.institutionId = institutionId;
    if (active !== undefined) updateData.statusActive = active;
    
    console.log("Update data:", updateData);
    
    await db.update(users).set(updateData).where(eq(users.id, id));
    await db.insert(adminAuditLogs).values({ 
      adminId: (req as any).adminId, 
      action: "USER_UPDATE", 
      targetUserId: id, 
      details: { prev, next: updateData }
    });
    
    console.log("User updated successfully");
    res.json({ ok: true });
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ error: "Failed to update user" });
  }
});

// Update user status
router.patch("/users/:id/status", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { statusActive } = req.body as { statusActive: boolean };
    
    const prev = (await db.select().from(users).where(eq(users.id, id)))[0];
    if (!prev) {
      return res.status(404).json({ error: "User not found" });
    }
    
    await db.update(users).set({ statusActive }).where(eq(users.id, id));
    await db.insert(adminAuditLogs).values({ 
      adminId: (req as any).adminId, 
      action: "USER_STATUS_UPDATE", 
      targetUserId: id, 
      details: { prev: { statusActive: prev.statusActive }, next: { statusActive } }
    });
    
    res.json({ ok: true });
  } catch (error) {
    console.error("Error updating user status:", error);
    res.status(500).json({ error: "Failed to update user status" });
  }
});

// Update user role
router.patch("/users/:id/role", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { role } = req.body as { role: string };
    
    // Validate role is one of the allowed values
    const validRoles = ['ADMIN', 'STAFF', 'STUDENT', 'CITIZEN', 'UNASSIGNED'] as const;
    if (!validRoles.includes(role as any)) {
      return res.status(400).json({ error: "Invalid role" });
    }
    
    const prev = (await db.select().from(users).where(eq(users.id, id)))[0];
    if (!prev) {
      return res.status(404).json({ error: "User not found" });
    }
    
    await db.update(users).set({ role: role as typeof validRoles[number] }).where(eq(users.id, id));
    await db.insert(adminAuditLogs).values({ 
      adminId: (req as any).adminId, 
      action: "USER_ROLE_UPDATE", 
      targetUserId: id, 
      details: { prev: { role: prev.role }, next: { role } }
    });
    
    res.json({ ok: true });
  } catch (error) {
    console.error("Error updating user role:", error);
    res.status(500).json({ error: "Failed to update user role" });
  }
});


router.get("/institutions", async (_req, res) => {
  try {
    const rows = await db.select({
      id: institutions.id,
      name: institutions.name,
      type: institutions.type,
      emailDomains: institutions.emailDomains,
      autoEnrollEnabled: institutions.autoEnrollEnabled,
      ssoEnabled: institutions.ssoEnabled,
      samlEntityId: institutions.samlEntityId,
      samlSsoUrl: institutions.samlSsoUrl
    }).from(institutions);
    res.json(rows);
  } catch (error) {
    console.error("Error fetching institutions:", error);
    res.status(500).json({ error: "Failed to fetch institutions" });
  }
});


router.patch("/institutions/:id/sso", async (req, res) => {
  try {
    const id = req.params.id;
    const { enabled } = req.body as { enabled: boolean };
    
    const prev = (await db.select().from(institutions).where(eq(institutions.id, id)))[0];
    if (!prev) {
      return res.status(404).json({ error: "Institution not found" });
    }
    
    await db.update(institutions).set({ ssoEnabled: enabled }).where(eq(institutions.id, id));
    await db.insert(adminAuditLogs).values({ 
      adminId: (req as any).adminId, 
      action: enabled ? "SSO_ENABLE" : "SSO_DISABLE", 
      targetUserId: null,
      details: { 
        institutionId: id, 
        institutionName: prev.name,
        prev: { ssoEnabled: prev.ssoEnabled },
        next: { ssoEnabled: enabled }
      } 
    });
    
    res.json({ ok: true });
  } catch (error) {
    console.error("Error updating institution SSO:", error);
    res.status(500).json({ error: "Failed to update institution SSO" });
  }
});

// Unlock user account
router.post("/users/:id/unlock", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    const user = (await db.select().from(users).where(eq(users.id, id)))[0];
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    
    const wasLocked = user.lockUntil && new Date() < user.lockUntil;
    
    await db.update(users).set({ 
      failedAttempts: 0, 
      lockUntil: null 
    }).where(eq(users.id, id));
    
    // Log the action
    await db.insert(adminAuditLogs).values({ 
      adminId: (req as any).adminId, 
      action: "ACCOUNT_UNLOCK", 
      targetUserId: id, 
      details: { 
        wasLocked,
        previousLockUntil: user.lockUntil,
        previousFailedAttempts: user.failedAttempts
      }
    });
    
    // Send unlock notification email
    if (wasLocked) {
      await sendAccountUnlockEmail(user.email);
    }
    
    res.json({ 
      ok: true, 
      message: wasLocked ? "Account unlocked successfully" : "Account was not locked" 
    });
  } catch (error) {
    console.error("Error unlocking user account:", error);
    res.status(500).json({ error: "Failed to unlock user account" });
  }
});

// Get audit logs
router.get("/audit-logs", async (_req, res) => {
  try {
    const rows = await db.select({
      id: adminAuditLogs.id,
      adminId: adminAuditLogs.adminId,
      action: adminAuditLogs.action,
      targetUserId: adminAuditLogs.targetUserId,
      details: adminAuditLogs.details,
      createdAt: adminAuditLogs.createdAt,
      adminEmail: users.email
    })
    .from(adminAuditLogs)
    .leftJoin(users, eq(adminAuditLogs.adminId, users.id))
    .orderBy(adminAuditLogs.createdAt);
    
    // Get target user emails
    const logsWithTargetEmails = await Promise.all(
      rows.map(async (log) => {
        if (log.targetUserId) {
          const targetUser = await db.select({ email: users.email })
            .from(users)
            .where(eq(users.id, log.targetUserId))
            .limit(1);
          return {
            ...log,
            targetUserEmail: targetUser[0]?.email || null
          };
        }
        return { ...log, targetUserEmail: null };
      })
    );
    
    res.json(logsWithTargetEmails);
  } catch (error) {
    console.error("Error fetching audit logs:", error);
    res.status(500).json({ error: "Failed to fetch audit logs" });
  }
});


export default router;