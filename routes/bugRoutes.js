
import express from 'express'
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/authRoleMiddleware.js';
import { createBug, getBugsByProject, updateBugStatus } from '../controller/bugController.js';
const bugsRoutes = express.Router();

//Bug Routes
bugsRoutes.post("/", protect, authorizeRoles('tester'), createBug);
bugsRoutes.get("/:projectId", protect, getBugsByProject);
bugsRoutes.patch('/:bugId', protect, authorizeRoles('developer', 'tester'), updateBugStatus)

export default bugsRoutes;
