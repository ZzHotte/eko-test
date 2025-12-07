import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertActionSchema,
  ACTION_TYPES,
  ACHIEVEMENT_TYPES,
} from "@shared/schema";
import leafyRouter from "./routes/leafy";
import ecoMirrorRouter from "./routes/eco-mirror";
import ecoCoinRouter from "./routes/eco-coins";
import videoRouter from "./routes/videos";
import ekoVerseRouter from "./routes/ekoverse";
import scope3Router from "./routes/scope3";
import userRouter from "./routes/user";
import adminRouter from "./routes/admin";
import { sendInvitationEmail, sendEmail } from "./email";
import challengeRouter from "./routes/challenge";
import notificationRouter from "./routes/notification";
import reportsRouter from "./routes/reports";
import path from "path";
import express from "express";
import { db } from "./db";
import { users, institutions } from "@shared/schema";
import { eq } from "drizzle-orm";

export async function registerRoutes(app: Express): Promise<Server> {
  // Serve uploaded files statically with proper MIME types
  app.use(
    "/uploads",
    express.static(path.join(process.cwd(), "uploads"), {
      setHeaders: (res, filePath) => {
        // Set appropriate MIME types for videos
        if (filePath.endsWith(".mp4")) {
          res.setHeader("Content-Type", "video/mp4");
        } else if (filePath.endsWith(".webm")) {
          res.setHeader("Content-Type", "video/webm");
        } else if (filePath.endsWith(".mov")) {
          res.setHeader("Content-Type", "video/quicktime");
        }
        // Add cache control headers for better performance
        res.setHeader("Cache-Control", "public, max-age=86400");
      },
    })
  );

  // Register the routers
  app.use(leafyRouter);
  app.use("/api/eco-mirror", ecoMirrorRouter);
  app.use("/api/eco-coins", ecoCoinRouter);
  app.use("/api/videos", videoRouter); // Add the video routes
  app.use(ekoVerseRouter); // Add the EkoVerse routes
  app.use("/api/scope3", scope3Router); // Add the Scope 3 routes
  app.use("/api/users", userRouter); // Add the User routes
  app.use("/api/challenges", challengeRouter); // Add the Challenge routes
  app.use("/api/admin", adminRouter); // Add the Admin routes
  app.use("/api/notifications", notificationRouter); // Add the Notification routes
  app.use("/api/reports", reportsRouter); // Add the Reports routes

  app.post("/api/send-invitation", async (req, res) => {
    try {
      const { email, type, title, id } = req.body;
      const inviteUrl = `${req.protocol}://${req.get("host")}/${type}s/${id}`;

      const success = await sendInvitationEmail(email, type, title, inviteUrl);

      if (success) {
        res.json({ message: "Invitation sent successfully" });
      } else {
        res.status(500).json({ message: "Failed to send invitation" });
      }
    } catch (error) {
      console.error("Error sending invitation:", error);
      res.status(500).json({ message: "Failed to send invitation" });
    }
  });

  // Contact admin endpoint
  app.post("/api/contact-admin", async (req, res) => {
    try {
      const { subject, message, userEmail, userName } = req.body;

      console.log("Contact admin request received:", {
        subject,
        message,
        userEmail,
        userName,
      });

      // Get all admin users from database
      const adminUsers = await db
        .select({
          email: users.email,
          username: users.username,
          role: users.role,
        })
        .from(users)
        .where(eq(users.role, "ADMIN"));

      console.log("Admin users found in database:", adminUsers);

      if (adminUsers.length === 0) {
        console.log("No admin users found in database");
        return res
          .status(404)
          .json({ error: "No admin users found in database" });
      }

      // Send email to all admin users
      const emailPromises = adminUsers.map((admin) => {
        const emailContent = `
          <h3>New Contact Request from ${userName || "User"}</h3>
          <p><strong>From:</strong> ${userEmail || "Unknown"}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
          <hr>
          <p><em>This message was sent through the EkoEarn platform contact system.</em></p>
        `;

        console.log(`Sending email to admin: ${admin.email}`);

        return sendEmail({
          to: admin.email,
          subject: `[EkoEarn Contact] ${subject}`,
          text: `New contact request from ${userName || "User"} (${
            userEmail || "Unknown"
          }):\n\n${message}`,
          html: emailContent,
        });
      });

      const results = await Promise.allSettled(emailPromises);
      const successCount = results.filter(
        (result) => result.status === "fulfilled"
      ).length;

      console.log(
        "Email sending results:",
        results.map((r) => ({
          status: r.status,
          reason: r.status === "rejected" ? r.reason : "success",
        }))
      );

      if (successCount > 0) {
        res.json({
          message: `Message sent successfully to ${successCount} administrator(s)`,
          sentTo: successCount,
          totalAdmins: adminUsers.length,
        });
      } else {
        console.error(
          "All email sending failed:",
          results.filter((r) => r.status === "rejected").map((r) => r.reason)
        );
        res
          .status(500)
          .json({ error: "Failed to send message to any administrators" });
      }
    } catch (error) {
      console.error("Error sending contact message:", error);
      res.status(500).json({ error: "Failed to send contact message" });
    }
  });

  // Test endpoint to verify server is working
  app.get("/api/test", (req, res) => {
    res.json({
      message: "Server is working",
      timestamp: new Date().toISOString(),
    });
  });

  // Debug endpoint to check all users and admin users
  app.get("/api/debug/users", async (req, res) => {
    try {
      const allUsers = await db
        .select({
          id: users.id,
          email: users.email,
          username: users.username,
          role: users.role,
        })
        .from(users);

      const adminUsers = allUsers.filter((user) => user.role === "ADMIN");

      res.json({
        totalUsers: allUsers.length,
        adminUsers: adminUsers,
        allUsers: allUsers,
      });
    } catch (error) {
      console.error("Debug users error:", error);
      res.status(500).json({ error: "Failed to fetch users" });
    }
  });

  app.get("/api/users/:userId", async (req, res) => {
    res.json({
      id: Number(req.params.userId),
      username: "testuser",
      password: "password",
      points: 6000,
      totalCo2Saved: 125.5,
      totalPlasticReduced: 45.2,
      totalEnergySaved: 320.8,
      totalWaterSaved: 1250.0,
    });
  });

  app.get("/api/actions/:userId", async (req, res) => {
    const actions = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return {
        id: i + 1,
        userId: Number(req.params.userId),
        type: Object.values(ACTION_TYPES)[
          i % Object.values(ACTION_TYPES).length
        ].type,
        points: Math.floor(Math.random() * 100) + 50,
        co2Saved: Math.random() * 20 + 10,
        plasticReduced: Math.random() * 10 + 5,
        energySaved: Math.random() * 50 + 25,
        completed: true,
        completedAt: date.toISOString(),
      };
    });
    res.json(actions);
  });

  app.post("/api/actions", async (req, res) => {
    const { userId, type, distance } = req.body;
    const actionType = ACTION_TYPES[type as keyof typeof ACTION_TYPES];

    if (!actionType) {
      return res.status(400).json({ message: "Invalid action type" });
    }

    // Ensure distance is properly parsed as a number
    const parsedDistance =
      typeof distance === "number" ? distance : parseFloat(distance || "0");

    // Calculate points based on action type
    let additionalPoints = 0;
    if (type === "CYCLING") {
      // For cycling, calculate points based on distance
      additionalPoints = Math.floor(
        parsedDistance * (actionType.type === "CYCLING" ? 0.168 : 1)
      );
    }

    const action = await storage.createAction(userId, {
      type: actionType.type,
      points: actionType.points + additionalPoints,
      co2Saved:
        type === "CYCLING"
          ? parsedDistance * (actionType.co2Saved || 0.5)
          : actionType.co2Saved,
      plasticReduced: actionType.plasticReduced,
      energySaved: actionType.energySaved,
      distance: type === "CYCLING" ? parsedDistance : 0,
    });

    console.log(`Created ${type} action with distance: ${parsedDistance}km`);
    res.json(action);
  });

  app.post("/api/actions/:actionId/complete", async (req, res) => {
    const actionId = Number(req.params.actionId);
    const existingAction = await storage.getAction(actionId);

    if (!existingAction) {
      return res.status(404).json({ message: "Action not found" });
    }

    if (existingAction.completed) {
      return res.status(400).json({ message: "Action already completed" });
    }

    const action = await storage.completeAction(actionId);

    const user = await storage.updateUserPoints(action.userId, action.points, {
      co2Saved: action.co2Saved,
      plasticReduced: action.plasticReduced,
      energySaved: action.energySaved,
    });

    const achievements = await storage.getUserAchievements(action.userId);

    for (const [, achievement] of Object.entries(ACHIEVEMENT_TYPES)) {
      if (
        user.points >= achievement.requirement &&
        !achievements.find((a) => a.type === achievement.type)
      ) {
        await storage.createAchievement(action.userId, achievement.type);
      }
    }

    res.json(action);
  });

  app.get("/api/achievements/:userId", async (req, res) => {
    const achievements = await storage.getUserAchievements(
      Number(req.params.userId)
    );
    res.json(achievements);
  });

  app.get("/api/leaderboard", async (req, res) => {
    const leaderboard = await storage.getLeaderboard();
    res.json(leaderboard);
  });

  const httpServer = createServer(app);
  return httpServer;
}
