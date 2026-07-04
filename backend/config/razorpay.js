import dotenv from "dotenv";
import Razorpay from "razorpay";

// Same fix as config/cloudinary.js — load env vars here directly so this
// works regardless of when/where this module gets imported.
dotenv.config();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export default razorpay;
