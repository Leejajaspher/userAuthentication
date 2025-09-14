import express from 'express';
import { getProfile } from '../controllers/authControllers.js';
import { verifyToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Protected route
router.get('/me', verifyToken, getProfile);

export default router;
