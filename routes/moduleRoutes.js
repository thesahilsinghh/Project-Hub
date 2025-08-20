
import express from 'express'
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/authRoleMiddleware.js';
import { createModule, getModulesByProject, getAllModules } from '../controller/moduleController.js';
const modulesRoutes = express.Router();

// Routes
modulesRoutes.get("/:projectId", protect, getModulesByProject);
modulesRoutes.get("/", protect, getAllModules);

// admin routes
modulesRoutes.post("/", protect, authorizeRoles('admin'), createModule);


export default modulesRoutes;
