import jwt from "jsonwebtoken";
import User from "../models/User.js";

function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
}

function sanitize(user) {
  const { _id, name, email, phone, role } = user;
  return { id: _id, name, email, phone, role };
}

export async function register(req, res) {
  const { name, email, password, phone } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email and password are required" });
  }
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) return res.status(400).json({ message: "An account with this email already exists" });

  const user = await User.create({ name, email, password, phone });
  res.status(201).json({ user: sanitize(user), token: signToken(user) });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email: (email || "").toLowerCase() });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }
  res.json({ user: sanitize(user), token: signToken(user) });
}

export async function me(req, res) {
  res.json({ user: sanitize(req.user) });
}

export async function updateProfile(req, res) {
  const { name, phone, addresses } = req.body;
  const user = await User.findById(req.user._id);
  if (name) user.name = name;
  if (phone) user.phone = phone;
  if (addresses) user.addresses = addresses;
  await user.save();
  res.json({ user: sanitize(user) });
}
