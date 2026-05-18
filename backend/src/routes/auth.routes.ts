import { Router } from "express";
import * as authController from "../controllers/auth.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

// POST /api/auth/login - create token for User login
router.post("/login", authController.login);

// POST /api/auth/logout - delete token for current user
router.post("/logout", authController.logout);

// GET /api/auth/getMe - Get authenticated user info
router.get("/getMe", authMiddleware, authController.getMe);

export default router;
