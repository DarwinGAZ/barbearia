import { Router } from "express";
import * as userController from "../controllers/user.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

// POST /api/users - Create a new User
router.post("/", userController.createUser);

// GET /api/users - List users (with pagination)
router.get("/", authMiddleware, userController.listUsers);

// GET /api/users/:id - get User by id
router.get("/:id", authMiddleware, userController.getUser);

// DELETE /api/users/:id - delete User
router.delete("/:id", authMiddleware, userController.deleteUser);

// PUT /api/users/:id - update User datas
router.put("/:id", authMiddleware, userController.updateUser);

// BOOK USER

// POST /api/users/book/:id - update book from user
router.put("/book/:id", authMiddleware, userController.updateBook);

// put /api/users/book/cancel/:id - cancel book from user
router.put("/book/cancel/:id", authMiddleware, userController.cancelBook);

export default router;
