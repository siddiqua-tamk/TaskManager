import Joi from "joi";

export const createTaskSchema = Joi.object({
  title: Joi.string().max(120).required(),
  description: Joi.string().max(2000).allow("").optional(),
  dueDate: Joi.date().iso().required(),
  status: Joi.string().valid("pending", "completed").optional()
});

export const updateTaskSchema = Joi.object({
  title: Joi.string().max(120).optional(),
  description: Joi.string().max(2000).allow("").optional(),
  dueDate: Joi.date().iso().optional(),
  status: Joi.string().valid("pending", "completed").optional()
}).min(1);
