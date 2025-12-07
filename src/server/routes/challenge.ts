import { Router } from "express";
import { z } from "zod";
import { storage } from "../storage";
import {
  insertChallengeSchema,
  insertUserChallengeSchema,
  CHALLENGE_TYPES,
  COMMUNITY_CHALLENGE_TYPES,
} from "@shared/schema";

const router = Router();

// Get challenge types
router.get("/types", async (req, res) => {
  try {
    res.json({
      baseChallenges: CHALLENGE_TYPES,
      communityChallenges: COMMUNITY_CHALLENGE_TYPES,
    });
  } catch (error) {
    console.error("Error fetching challenge types:", error);
    res.status(500).json({ error: "Failed to fetch challenge types" });
  }
});

// Get all challenges
router.get("/", async (req, res) => {
  try {
    const challenges = await storage.getAllChallenges();
    res.json(challenges);
  } catch (error) {
    console.error("Error fetching challenges:", error);
    res.status(500).json({ error: "Failed to fetch challenges" });
  }
});

// Create a new challenge
router.post("/", async (req, res) => {
  try {
    const challengeData = {
      ...req.body,
      startDate: new Date(req.body.startDate),
      endDate: new Date(req.body.endDate),
    };
    const validatedData = insertChallengeSchema.parse(challengeData);
    const challenge = await storage.createChallenge(validatedData);
    res.status(201).json(challenge);
  } catch (error) {
    if (error instanceof z.ZodError) {
      res
        .status(400)
        .json({ error: "Validation error", details: error.errors });
    } else {
      console.error("Error creating challenge:", error);
      res.status(500).json({ error: "Failed to create challenge" });
    }
  }
});

// Update a challenge
router.put("/:id", async (req, res) => {
  try {
    const challengeId = parseInt(req.params.id);
    const updateData = {
      ...req.body,
      startDate: req.body.startDate ? new Date(req.body.startDate) : undefined,
      endDate: req.body.endDate ? new Date(req.body.endDate) : undefined,
    };
    const updatedChallenge = await storage.updateChallenge(
      challengeId,
      updateData
    );
    res.json(updatedChallenge);
  } catch (error) {
    if (error instanceof Error && error.message.includes("not found")) {
      res.status(404).json({ error: error.message });
    } else {
      console.error("Error updating challenge:", error);
      res.status(500).json({ error: "Failed to update challenge" });
    }
  }
});

// Deactivate a challenge
router.patch("/:id/deactivate", async (req, res) => {
  try {
    const challengeId = parseInt(req.params.id);
    const updatedChallenge = await storage.deactivateChallenge(challengeId);
    res.json(updatedChallenge);
  } catch (error) {
    if (error instanceof Error && error.message.includes("not found")) {
      res.status(404).json({ error: error.message });
    } else {
      console.error("Error deactivating challenge:", error);
      res.status(500).json({ error: "Failed to deactivate challenge" });
    }
  }
});

// Delete a challenge
router.delete("/:id", async (req, res) => {
  try {
    const challengeId = parseInt(req.params.id);
    await storage.deleteChallenge(challengeId);
    res.status(204).send();
  } catch (error) {
    if (error instanceof Error && error.message.includes("not found")) {
      res.status(404).json({ error: error.message });
    } else {
      console.error("Error deleting challenge:", error);
      res.status(500).json({ error: "Failed to delete challenge" });
    }
  }
});

// User joins a challenge
router.post("/:id/join", async (req, res) => {
  try {
    const challengeId = parseInt(req.params.id);
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    const userChallenge = await storage.joinChallenge(userId, challengeId);
    res.status(201).json(userChallenge);
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes("already joined")) {
        return res.status(400).json({ error: error.message });
      }
      if (error.message.includes("inactive or does not exist")) {
        return res.status(400).json({ error: error.message });
      }
      if (error.message.includes("User with ID")) {
        return res.status(404).json({ error: error.message });
      }
    }
    console.error("Error joining challenge:", error);
    res.status(500).json({ error: "Failed to join challenge" });
  }
});

// Get challenges joined by a user
router.get("/user/:userId", async (req, res) => {
  try {
    const userId = parseInt(req.params.userId);
    const { status } = req.query;

    const options: any = {};
    if (status) options.status = status as string;

    const userChallenges = await storage.getUserChallenges(userId, options);
    res.json(userChallenges);
  } catch (error) {
    console.error("Error fetching user challenges:", error);
    res.status(500).json({ error: "Failed to fetch user challenges" });
  }
});

// Get participants of a challenge
router.get("/:id/participants", async (req, res) => {
  try {
    const challengeId = parseInt(req.params.id);
    const { status } = req.query;

    const options: any = {};
    if (status) options.status = status as string;

    const participants = await storage.getChallengeParticipants(
      challengeId,
      options
    );
    res.json(participants);
  } catch (error) {
    console.error("Error fetching challenge participants:", error);
    res.status(500).json({ error: "Failed to fetch participants" });
  }
});

// Update user's progress in a challenge
router.patch("/:id/progress", async (req, res) => {
  try {
    const challengeId = parseInt(req.params.id);
    const { userId, progress } = req.body;

    if (userId === undefined || progress === undefined) {
      return res
        .status(400)
        .json({ error: "userId and progress are required" });
    }

    const updatedProgress = await storage.updateChallengeProgress(
      userId,
      challengeId,
      progress
    );
    res.json(updatedProgress);
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes("not found")) {
        return res.status(404).json({ error: error.message });
      }
      if (error.message.includes("not part of challenge")) {
        return res.status(400).json({ error: error.message });
      }
      if (error.message.includes("has expired")) {
        return res.status(400).json({ error: error.message });
      }
    }
    console.error("Error updating challenge progress:", error);
    res.status(500).json({ error: "Failed to update progress" });
  }
});

// User claims challenge rewards
router.post("/:id/claim-rewards", async (req, res) => {
  try {
    const challengeId = parseInt(req.params.id);
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    const updated = await storage.claimChallengeRewards(userId, challengeId);
    res.json(updated);
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes("not part of challenge")) {
        return res.status(400).json({ error: error.message });
      }
      if (error.message.includes("has not completed")) {
        return res.status(400).json({ error: error.message });
      }
      if (error.message.includes("already been claimed")) {
        return res.status(400).json({ error: error.message });
      }
    }
    console.error("Error claiming challenge rewards:", error);
    res.status(500).json({ error: "Failed to claim rewards" });
  }
});

// Join challenge by email
router.post("/:id/join-by-emails", async (req, res) => {
  try {
    const challengeId = parseInt(req.params.id);
    const { emails } = req.body;

    if (!emails || !Array.isArray(emails) || emails.length === 0) {
      return res.status(400).json({
        error: "emails is required and must be a non-empty array",
      });
    }

    // If adminId is provided, filter emails to only include users in the same institution
    const adminId = req.body?.adminId;
    let filteredEmails = emails;
    const preFilteredFailed: Array<{ email: string; reason: string }> = [];
    if (adminId) {
      try {
        const admin = await storage.getUser(adminId);
        if (admin && admin.institutionId) {
          const allowed: string[] = [];
          for (const email of emails) {
            const u = await storage.getUserByEmail(email);
            if (
              u &&
              u.institutionId &&
              u.institutionId === admin.institutionId
            ) {
              allowed.push(email);
            } else {
              // record as failed because different institution
              preFilteredFailed.push({
                email,
                reason: "User not in same institution as admin",
              });
            }
          }
          filteredEmails = allowed;
        }
      } catch (err) {
        console.warn(
          "Failed to apply institution filter for join-by-emails",
          err
        );
      }
    }

    const { success, failed } = await storage.batchJoinChallengeByEmail(
      challengeId,
      filteredEmails
    );

    // Combine pre-filter failures (different institution) with storage failures
    const combinedFailedDetails = [...preFilteredFailed, ...failed];

    res.status(201).json({
      total: emails.length,
      success: success.length,
      failed: combinedFailedDetails.length,
      successRecords: success,
      failedDetails: combinedFailedDetails,
    });
  } catch (error) {
    if (error instanceof Error) {
      if (
        error.message.includes("Challenge") &&
        error.message.includes("not found")
      ) {
        return res.status(404).json({ error: error.message });
      }
      if (error.message.includes("expired")) {
        return res.status(400).json({ error: error.message });
      }
    }
    console.error("Error joining challenge by emails:", error);
    res.status(500).json({ error: "Failed to join challenge by emails" });
  }
});

// Check if user has joined a challenge
router.get("/:id/check-join/:userId", async (req, res) => {
  try {
    const challengeId = parseInt(req.params.id);
    const userId = parseInt(req.params.userId);

    const isJoined = await storage.isUserInChallenge(userId, challengeId);
    res.json({ isJoined });
  } catch (error) {
    console.error("Error checking challenge membership:", error);
    res.status(500).json({ error: "Failed to check membership" });
  }
});

export default router;
