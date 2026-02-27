import express from "express";
import adminRoutes from "../modules/admin/admin.routes.js";
// import imageRoutes from "../modules/image/image.routes.js";

const router = express.Router();

// Admin Routes
router.use("/admin", adminRoutes);

// Image Routes
// router.use("/images", imageRoutes);

export default router;