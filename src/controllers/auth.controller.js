import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

function signToken(userId, role) {
  return jwt.sign(
    { sub: userId, role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
  );
}

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, role, adminInviteCode } = req.body;

  const existing = await User.findOne({ email });
  if (existing) return res.status(409).json({ message: "Email already registered" });

  let finalRole = "user";

  // Allow admin creation only with correct invite code
  if (role === "admin") {
    const expected = process.env.ADMIN_INVITE_CODE;
    if (!expected || adminInviteCode !== expected) {
      return res.status(403).json({ message: "Invalid admin invite code" });
    }
    finalRole = "admin";
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await User.create({ name, email, passwordHash, role: finalRole });

  const token = signToken(user._id.toString(), user.role);

  res.status(201).json({
    user: { id: user._id.toString(), name: user.name, email: user.email, role: user.role },
    token
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ message: "Invalid credentials" });

  const token = signToken(user._id.toString(), user.role);

  res.json({
    user: { id: user._id.toString(), name: user.name, email: user.email, role: user.role },
    token
  });
});
