import { Router } from "express";
import * as barberController from "../controllers/barber.controller";
import { adminMiddleware } from "../middlewares/admin.middleware";

const router = Router();

// POST /api/barbers - Create a new barber
router.post("/", adminMiddleware, barberController.createBarber);

// GET /api/barbers - List barbers
router.get("/", barberController.listBarbers);

// GET /api/barbers/:id - Get barber by id
router.get("/:id", barberController.getBarber);

// PUT /api/barbers/:id - Update barber
router.put("/:id", adminMiddleware, barberController.updateBarber);

// DELETE /api/barbers/:id - Delete barber
router.delete("/:id", adminMiddleware, barberController.deleteBarber);

// PUT /api/barbers/book/:id - Update barber booking
router.put("/book/:id", barberController.updateBook);

export default router;
