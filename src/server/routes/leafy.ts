import express from "express";
import { getLeafyResponse } from "../services/leafy";

const router = express.Router();

router.post("/api/leafy", async (req, res) => {
  const { message } = req.body;
  
  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  try {
    const response = await getLeafyResponse(message);
    res.json(response);
  } catch (error) {
    console.error("Error in Leafy API:", error);
    res.status(500).json({ 
      error: "Failed to get response from Leafy",
      success: false 
    });
  }
});

export default router;
