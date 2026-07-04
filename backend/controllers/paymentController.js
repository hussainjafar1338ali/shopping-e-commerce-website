import crypto from "crypto";
import razorpay from "../config/razorpay.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

// POST /api/payments/create-order
// Creates a Razorpay order for the given amount (in rupees). Called right
// before opening the Razorpay checkout popup on the frontend.
export async function createRazorpayOrder(req, res) {
  const { amount } = req.body; // amount in rupees
  if (!amount || amount <= 0) return res.status(400).json({ message: "Invalid amount" });

  const order = await razorpay.orders.create({
    amount: Math.round(amount * 100), // paise
    currency: "INR",
    receipt: `mr_${Date.now()}`,
  });

  res.json({ orderId: order.id, amount: order.amount, currency: order.currency, keyId: process.env.RAZORPAY_KEY_ID });
}

// POST /api/payments/verify
// Verifies the payment signature returned by Razorpay checkout, then creates
// the actual Order document in MongoDB with paymentStatus: "paid".
export async function verifyAndCreateOrder(req, res) {
  const {
    razorpay_order_id, razorpay_payment_id, razorpay_signature,
    items, shippingAddress, guestInfo,
  } = req.body;

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  if (expectedSignature !== razorpay_signature) {
    return res.status(400).json({ message: "Payment verification failed" });
  }

  const totalAmount = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  const order = await Order.create({
    user: req.user?._id,
    guestInfo,
    items,
    shippingAddress,
    paymentMethod: "Razorpay",
    paymentStatus: "paid",
    totalAmount,
  });

  for (const item of items) {
    await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.qty } }).catch(() => {});
  }

  res.status(201).json(order);
}
