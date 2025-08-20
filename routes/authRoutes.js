import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/authRoleMiddleware.js";
import { getAllUsers, getMe, loginUser, registerUser } from "../controller/authController.js";

const authRoutes = express.Router();

authRoutes.post("/login", loginUser);
authRoutes.get("/me", protect, getMe);

//admin routes
authRoutes.post("/register", protect, authorizeRoles('admin'), registerUser);
authRoutes.get('/', protect, authorizeRoles('admin'), getAllUsers)

export default authRoutes;
