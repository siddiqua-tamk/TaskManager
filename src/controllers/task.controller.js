import Task from "../models/Task.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

// GET /tasks?q=&status=&dueBefore=&dueAfter=&sort=&page=&limit=
export const getAllTasks = asyncHandler(async (req, res) => {
  const {
    q,
    status,
    dueBefore,
    dueAfter,
    sort = "-createdAt",
    page = "1",
    limit = "10"
  } = req.query;

  const filter = {};

  if (status) filter.status = status;

  if (dueBefore || dueAfter) {
    filter.dueDate = {};
    if (dueBefore) filter.dueDate.$lte = new Date(dueBefore);
    if (dueAfter) filter.dueDate.$gte = new Date(dueAfter);
  }

  if (q) {
    const regex = new RegExp(String(q), "i");
    filter.$or = [{ title: regex }, { description: regex }];
  }

  const pageNum = Math.max(parseInt(page, 10) || 1, 1);
  const limitNum = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);
  const skip = (pageNum - 1) * limitNum;

  const [items, total] = await Promise.all([
    Task.find(filter).sort(sort).skip(skip).limit(limitNum),
    Task.countDocuments(filter)
  ]);

  res.json({
    page: pageNum,
    limit: limitNum,
    total,
    items
  });
});

export const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
});

export const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create(req.body);
  res.status(201).json(task);
});

export const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
});

export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.status(204).send();
});
