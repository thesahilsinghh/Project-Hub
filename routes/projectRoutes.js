import express from 'express'
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/authRoleMiddleware.js';
import { createProject, getProjects } from '../controller/projectController.js';
const projectRoutes = express.Router();

//Project routes
projectRoutes.get("/", protect, getProjects);

//amdin routes
projectRoutes.post("/", protect, authorizeRoles('admin'), createProject);


export default projectRoutes;
