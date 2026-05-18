import { Router } from "express";
import * as bookController from "../controllers/book.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

// POST /api/book/:id - Create a new booking
router.post("/:id", authMiddleware, bookController.createBook);

// GET /api/book - List bookings
router.get("/", bookController.listBooks);

// GET /api/book/:id - Get booking by id
router.get("/:id", bookController.getBook);

// DELETE /api/book/:id - Delete booking
router.delete("/:id", authMiddleware, bookController.deleteBook);

export default router;
