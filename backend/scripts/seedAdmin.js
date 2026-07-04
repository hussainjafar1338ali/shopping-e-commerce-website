// Run once: node scripts/seedAdmin.js
// Creates the first admin account using ADMIN_EMAIL / ADMIN_PASSWORD from .env
import "dotenv/config";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";
import mongoose from "mongoose";

async function run() {
  await connectDB();
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD in .env first");
    process.exit(1);
  }

  const existing = await User.findOne({ email });
  if (existing) {
    console.log("Admin already exists:", email);
  } else {
    await User.create({ name: "Shop Admin", email, password, role: "admin" });
    console.log("Admin account created:", email);
  }
  await mongoose.disconnect();
}

run();
