// src/routes/users.ts
import express from 'express';
import { getProfile, updateProfile, uploadAvatar, getUserStats } from '../controllers/userController';
import { verifyToken } from '../middleware/auth';
import multer from 'multer';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.get('/me', verifyToken, getProfile);
router.put('/me', verifyToken, updateProfile);
router.post('/avatar', verifyToken, upload.single('avatar'), uploadAvatar);
router.get('/stats', verifyToken, getUserStats);

export default router;
