import { Router } from "express";
import * as categoriesController from "../controllers/category.controller";
import { adminMiddleware } from "../middlewares/admin.middleware";

const router = Router();

// POST /api/categories - Create a new category
router.post("/", adminMiddleware, categoriesController.createCategory);

// GET /api/categories - List categories
router.get("/", categoriesController.listCategories);

// GET /api/categories/:id - Get category by id
router.get("/:id", categoriesController.getCategory);

// PUT /api/categories/:id - Update category
router.put("/:id", adminMiddleware, categoriesController.updateCategory);

// DELETE /api/categories/:id - Delete category
router.delete("/:id", adminMiddleware, categoriesController.deleteCategory);

export default router;
