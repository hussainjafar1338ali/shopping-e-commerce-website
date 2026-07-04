import Order from "../models/Order.js";
import Product from "../models/Product.js";

export async function createOrder(req, res) {
  const { items, shippingAddress, paymentMethod, guestInfo } = req.body;
  if (!items || items.length === 0) return res.status(400).json({ message: "Order must contain at least one item" });

  const totalAmount = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  const order = await Order.create({
    user: req.user?._id,
    guestInfo,
    items,
    shippingAddress,
    paymentMethod,
    totalAmount,
  });

  // decrement stock (best-effort, does not block order creation on failure)
  for (const item of items) {
    await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.qty } }).catch(() => {});
  }

  res.status(201).json(order);
}

export async function myOrders(req, res) {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
}

export async function trackOrder(req, res) {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });
  res.json({ status: order.status, updatedAt: order.updatedAt });
}

// ADMIN
export async function listAllOrders(req, res) {
  const { status } = req.query;
  const filter = status ? { status } : {};
  const orders = await Order.find(filter).populate("user", "name email phone").sort({ createdAt: -1 });
  res.json(orders);
}

export async function updateOrderStatus(req, res) {
  const { status, paymentStatus } = req.body;
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });
  if (status) order.status = status;
  if (paymentStatus) order.paymentStatus = paymentStatus;
  await order.save();
  res.json(order);
}
