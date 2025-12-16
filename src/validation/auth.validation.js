import Joi from "joi";

export const registerSchema = Joi.object({
  name: Joi.string().min(2).max(80).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).max(72).required(),

  // Optional admin creation via invite code
  role: Joi.string().valid("user", "admin").optional(),
  adminInviteCode: Joi.string().optional()
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).max(72).required()
});
