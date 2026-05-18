import { Router, Request, Response } from "express";
import userRoutes from "./user.route";
import authRoutes from "./auth.routes";
import categoriesRoutes from "./categories.routes";
import productsRoutes from "./products.route";
import servicesRoutes from "./services.routes";
import barberRoutes from "./barber.routes";
import bookRoutes from "./book.routes";

const router = Router();

router.get("/ping", (req: Request, res: Response) => {
    res.json({ pong: true });
});

router.use("/auth", authRoutes);
router.use("/book", bookRoutes);
router.use("/categories", categoriesRoutes);
router.use("/products", productsRoutes);
router.use("/users", userRoutes);
router.use("/services", servicesRoutes);
router.use("/barbers", barberRoutes);

export default router;
