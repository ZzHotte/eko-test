import { Router } from 'express';
import OpenAI from 'openai';
import multer from 'multer';
import { storage as dbStorage } from '../storage';
import { VIDEO_INTERACTION_REWARDS } from '@shared/schema';
import path from 'path';
import fs from 'fs';

const router = Router();
const openai = new OpenAI();

// Configure multer for video uploads with better file handling
const multerStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Ensure the uploads directory exists
    const uploadDir = path.join(process.cwd(), 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Use a cleaned version of the original filename with its extension
    const fileExt = path.extname(file.originalname).toLowerCase();
    const filename = `${Date.now()}-${Math.round(Math.random() * 1E9)}${fileExt}`;
    cb(null, filename);
  }
});

const upload = multer({
  storage: multerStorage,
  limits: {
    fileSize: 100 * 1024 * 1024, // 100MB limit
  },
  fileFilter: (req, file, cb) => {
    // Check file types that are well-supported across devices
    const filetypes = /mp4|webm|mov|m4v|3gp/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Error: Please upload a valid video file (MP4, WebM, MOV, M4V, or 3GP)'));
  }
});

// Upload video endpoint
router.post('/upload', upload.single('video'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No video file provided' });
    }

    const { title, description } = req.body;
    // TODO: Get actual user ID from session
    const userId = 1;

    // Generate thumbnail (mock for now)
    const thumbnailUrl = `https://avatar.vercel.sh/${Math.random()}`;

    console.log('Creating video record with data:', {
      userId,
      title,
      description,
      videoUrl: req.file.path,
      thumbnailUrl,
      duration: 180
    });

    // Create video record
    const video = await dbStorage.createVideo({
      userId,
      title,
      description,
      videoUrl: req.file.path,
      thumbnailUrl,
      duration: 180, // Mock duration, implement actual duration calculation
    });

    console.log('Video record created:', video);

    // Award eco-coins for upload
    await dbStorage.createEcoCoinTransaction({
      userId,
      type: 'EARNING',
      amount: VIDEO_INTERACTION_REWARDS.UPLOAD.toString(),
      description: `Uploaded video: ${title}`,
    });

    // Update user's eco-coins balance
    await dbStorage.updateUserEcoCoins(userId, VIDEO_INTERACTION_REWARDS.UPLOAD);

    res.json({ success: true, video });
  } catch (error) {
    console.error('Error uploading video:', error);
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to upload video',
      success: false
    });
  }
});

// Add GET endpoint for videos
router.get('/', async (req, res) => {
  try {
    console.log('Fetching videos');
    const videos = await dbStorage.getVideos();
    console.log('Retrieved videos:', videos);
    res.json(videos);
  } catch (error) {
    console.error('Error fetching videos:', error);
    res.status(500).json({ error: 'Failed to fetch videos' });
  }
});

// Add DELETE endpoint for videos
router.delete('/:id', async (req, res) => {
  try {
    const videoId = parseInt(req.params.id);
    // TODO: Get actual user ID from session and check ownership
    const video = await dbStorage.getVideo(videoId);

    if (!video) {
      return res.status(404).json({ error: 'Video not found' });
    }

    // Delete the video file from uploads directory
    if (video.videoUrl) {
      const filePath = path.join(process.cwd(), video.videoUrl);
      try {
        await fs.promises.unlink(filePath);
      } catch (error) {
        console.error('Error deleting video file:', error);
      }
    }

    // Delete the video record from database
    await dbStorage.deleteVideo(videoId);

    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting video:', error);
    res.status(500).json({ error: 'Failed to delete video' });
  }
});

export default router;