import { Router } from "express";
import { z } from "zod";
import { storage } from "../storage";
import { insertNotificationSchema, users as usersTable } from "@shared/schema";
import { db } from "../db";
import { sendNotificationEmail } from "../email";
import { eq, or, and } from "drizzle-orm";

const router = Router();

// Create a notification
router.post("/", async (req, res) => {
  try {
    // Accept optional deliveryMethods for sending (e.g. ["push","email"])
    const body = req.body as any;
    const data = insertNotificationSchema.parse(body);
    const notification = await storage.createNotification(data);

    // If email delivery requested, send emails to target audience (async)
    const deliveryMethods: string[] = Array.isArray(body.deliveryMethods)
      ? body.deliveryMethods.map((d: string) => String(d).toLowerCase())
      : [];

    if (deliveryMethods.includes("email")) {
      // find admin to get institutionId
      const adminId = data.adminId;
      const admin = (
        await db.select().from(usersTable).where(eq(usersTable.id, adminId))
      )[0];
      if (admin && admin.institutionId) {
        // audience filter: all / student / staff
        let audienceFilter: any = undefined;
        if (data.audienceType === "all") {
          audienceFilter = undefined;
        } else if (data.audienceType === "student") {
          audienceFilter = eq(usersTable.role, "STUDENT");
        } else if (data.audienceType === "staff") {
          audienceFilter = eq(usersTable.role, "STAFF");
        }

        // build query
        let targets: any[] = [];
        if (audienceFilter) {
          targets = await db
            .select({ email: usersTable.email })
            .from(usersTable)
            .where(
              and(
                eq(usersTable.institutionId, admin.institutionId),
                audienceFilter
              )
            );
        } else {
          targets = await db
            .select({ email: usersTable.email })
            .from(usersTable)
            .where(eq(usersTable.institutionId, admin.institutionId));
        }
        // send emails in background (don't block response)
        Promise.allSettled(
          targets.map((t: any) =>
            sendNotificationEmail(t.email, data.title, data.message)
          )
        ).then((results) => {
          const failures = results.filter((r) => r.status === "rejected");
          if (failures.length)
            console.warn(`Some notification emails failed: ${failures.length}`);
        });
      }
    }

    res.status(201).json(notification);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

// Get notifications for a user
router.get("/user/:userId", async (req, res) => {
  try {
    const userId = Number(req.params.userId);
    if (isNaN(userId)) {
      return res.status(400).json({ error: "Invalid userId" });
    }
    const notifications = await storage.getUserNotifications(userId);
    res.json(notifications);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

// Mark a notification as read for a user
router.post("/user/:userId/read/:notificationId", async (req, res) => {
  try {
    const userId = Number(req.params.userId);
    const notificationId = Number(req.params.notificationId);
    if (isNaN(userId) || isNaN(notificationId)) {
      return res
        .status(400)
        .json({ error: "Invalid userId or notificationId" });
    }
    await storage.markNotificationAsRead(userId, notificationId);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

export default router;
