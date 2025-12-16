import { Router } from "express";
import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
} from "../controllers/task.controller.js";

import { requireAuth } from "../middleware/auth.js";
import { requireRole } from "../middleware/requireRole.js";
import { validate } from "../middleware/validate.js";
import { createTaskSchema, updateTaskSchema } from "../validation/task.validation.js";

const router = Router();

// Any logged-in user can READ
router.get("/", requireAuth, getAllTasks);
router.get("/:id", requireAuth, getTaskById);

// Admin-only can WRITE
router.post("/", requireAuth, requireRole("admin"), validate(createTaskSchema), createTask);
router.put("/:id", requireAuth, requireRole("admin"), validate(updateTaskSchema), updateTask);
router.delete("/:id", requireAuth, requireRole("admin"), deleteTask);

export default router;
