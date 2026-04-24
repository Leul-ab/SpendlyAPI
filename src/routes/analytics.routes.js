import express from "express";
import {
  summary,
  category,
  monthly,
} from "../controllers/analytics.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

/**
 * @swagger
 * /api/analytics/summary:
 *   get:
 *     summary: Get overall analytics summary
 *     tags: [Analytics]
 *     responses:
 *       200:
 *         description: Summary data retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get("/summary", authMiddleware, summary);

/**
 * @swagger
 * /api/analytics/category:
 *   get:
 *     summary: Get analytics by category
 *     tags: [Analytics]
 *     responses:
 *       200:
 *         description: Category analytics retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get("/category", authMiddleware, category);

/**
 * @swagger
 * /api/analytics/monthly:
 *   get:
 *     summary: Get monthly analytics data
 *     tags: [Analytics]
 *     responses:
 *       200:
 *         description: Monthly analytics retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get("/monthly", authMiddleware, monthly);

export default router;