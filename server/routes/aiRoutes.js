// AI Routes
import express from 'express';
import { recommendParking, chatAssistant } from '../controllers/aiController.js';

const router = express.Router();

// POST /api/ai/recommend - Get AI parking recommendation
router.post('/recommend', recommendParking);

// POST /api/ai/chat - Chat with AI assistant
router.post('/chat', chatAssistant);

export default router;
