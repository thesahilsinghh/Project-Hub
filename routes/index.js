import express from 'express';
import authRoutes from './authRoutes.js';
import projectRoutes from './projectRoutes.js';
import modulesRoutes from './moduleRoutes.js';
import bugsRoutes from './bugRoutes.js';

const router = express.Router();

// Routes mapped
router.use('/auth', authRoutes)
router.use('/projects', projectRoutes)
router.use('/modules', modulesRoutes)
router.use('/bugs', bugsRoutes)


export default router;