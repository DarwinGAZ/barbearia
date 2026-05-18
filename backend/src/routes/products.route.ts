import { Router } from "express";
import * as productController from "../controllers/product.controller";
import { adminMiddleware } from "../middlewares/admin.middleware";

const router = Router();

// POST /api/products - Create a new product
router.post("/", adminMiddleware, productController.createProduct);

// GET /api/products - List products
router.get("/", productController.listProducts);

// GET /api/products/:id - Get product by id
router.get("/:id", productController.getProduct);

// PUT /api/products/:id - Update product
router.put("/:id", adminMiddleware, productController.updateProduct);

// DELETE /api/products/:id - Delete product
router.delete("/:id", adminMiddleware, productController.deleteProduct);

export default router;
