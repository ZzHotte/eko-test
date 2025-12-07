import { Router, Request, Response } from "express";
import { storage } from "../storage";
import { z } from "zod";

// Define the Express session types
declare global {
  namespace Express {
    interface User {
      id: number;
      username: string;
      [key: string]: any;
    }
    
    interface Request {
      user?: User;
      isAuthenticated(): boolean;
    }
  }
}

const router = Router();

// Get user's EkoVerse world
router.get("/api/ekoverse/world", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  try {
    const userId = req.user!.id;
    const world = await storage.getUserEkoVerseWorld(userId);

    if (!world) {
      // Create a new world for first-time users
      const newWorld = await storage.createEkoVerseWorld({
        userId,
        name: "My EkoVerse",
        description: "My personal sustainability world",
        worldState: JSON.stringify({
          level: 1,
          environment: "GRASSLAND",
          weather: "CLEAR",
          time: "DAY",
        }),
        worldLevel: 1,
        isPublic: false,
      });

      return res.json({ world: newWorld });
    }

    return res.json({ world });
  } catch (error) {
    console.error("Error fetching EkoVerse world:", error);
    return res.status(500).json({ error: "Failed to fetch EkoVerse world" });
  }
});

// Get elements for a world
router.get("/api/ekoverse/elements/:worldId", async (req: Request, res: Response) => {
  try {
    const worldId = parseInt(req.params.worldId);
    if (isNaN(worldId)) {
      return res.status(400).json({ error: "Invalid world ID" });
    }

    const world = await storage.getEkoVerseWorld(worldId);
    if (!world) {
      return res.status(404).json({ error: "World not found" });
    }

    // If private world, check if user is the owner
    if (!world.isPublic && (!req.isAuthenticated() || req.user!.id !== world.userId)) {
      return res.status(403).json({ error: "Not authorized to view this world" });
    }

    const elements = await storage.getEkoVerseElements(worldId);
    return res.json({ elements });
  } catch (error) {
    console.error("Error fetching EkoVerse elements:", error);
    return res.status(500).json({ error: "Failed to fetch EkoVerse elements" });
  }
});

// Update world settings
router.patch("/api/ekoverse/world/:id", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  try {
    const worldId = parseInt(req.params.id);
    if (isNaN(worldId)) {
      return res.status(400).json({ error: "Invalid world ID" });
    }

    const world = await storage.getEkoVerseWorld(worldId);
    if (!world) {
      return res.status(404).json({ error: "World not found" });
    }

    // Check if user owns the world
    if (req.user!.id !== world.userId) {
      return res.status(403).json({ error: "Not authorized to update this world" });
    }

    const updateSchema = z.object({
      name: z.string().optional(),
      description: z.string().optional(),
      isPublic: z.boolean().optional(),
      worldState: z.string().optional(),
    });

    const validatedData = updateSchema.parse(req.body);
    const updatedWorld = await storage.updateEkoVerseWorld(worldId, validatedData);

    return res.json({ world: updatedWorld });
  } catch (error) {
    console.error("Error updating EkoVerse world:", error);
    return res.status(500).json({ error: "Failed to update EkoVerse world" });
  }
});

// Get public EkoVerse worlds
router.get("/api/ekoverse/public-worlds", async (_req: Request, res: Response) => {
  try {
    const worlds = await storage.getPublicEkoVerseWorlds();
    return res.json({ worlds });
  } catch (error) {
    console.error("Error fetching public EkoVerse worlds:", error);
    return res.status(500).json({ error: "Failed to fetch public EkoVerse worlds" });
  }
});

// Get interactions for a world
router.get("/api/ekoverse/interactions/:worldId", async (req: Request, res: Response) => {
  try {
    const worldId = parseInt(req.params.worldId);
    if (isNaN(worldId)) {
      return res.status(400).json({ error: "Invalid world ID" });
    }

    const world = await storage.getEkoVerseWorld(worldId);
    if (!world) {
      return res.status(404).json({ error: "World not found" });
    }

    // If private world, check if user is the owner
    if (!world.isPublic && (!req.isAuthenticated() || req.user!.id !== world.userId)) {
      return res.status(403).json({ error: "Not authorized to view this world's interactions" });
    }

    const interactions = await storage.getEkoVerseInteractions(worldId);
    return res.json({ interactions });
  } catch (error) {
    console.error("Error fetching EkoVerse interactions:", error);
    return res.status(500).json({ error: "Failed to fetch EkoVerse interactions" });
  }
});

// Add an interaction to a world
router.post("/api/ekoverse/interaction", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  try {
    const interactionSchema = z.object({
      worldId: z.number(),
      type: z.string(),
      details: z.string().optional(),
    });

    const validatedData = interactionSchema.parse(req.body);
    
    const world = await storage.getEkoVerseWorld(validatedData.worldId);
    if (!world) {
      return res.status(404).json({ error: "World not found" });
    }

    // Only world owner and visitors to public worlds can interact
    if (req.user!.id !== world.userId && !world.isPublic) {
      return res.status(403).json({ error: "Not authorized to interact with this world" });
    }

    const interaction = await storage.createEkoVerseInteraction({
      worldId: validatedData.worldId,
      userId: req.user!.id,
      type: validatedData.type,
      details: validatedData.details,
    });

    return res.json({ interaction });
  } catch (error) {
    console.error("Error creating EkoVerse interaction:", error);
    return res.status(500).json({ error: "Failed to create EkoVerse interaction" });
  }
});

export default router;