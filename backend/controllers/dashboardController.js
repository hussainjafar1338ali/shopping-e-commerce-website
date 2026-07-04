import Product from "../models/Product.js";
import Order from "../models/Order.js";
import User from "../models/User.js";

export async function dashboardStats(req, res) {
  const [totalProducts, outOfStock, totalOrders, totalUsers, revenueAgg, recentOrders] = await Promise.all([
    Product.countDocuments(),
    Product.countDocuments({ stock: 0 }),
    Order.countDocuments(),
    User.countDocuments({ role: "customer" }),
    Order.aggregate([
      { $match: { status: { $ne: "cancelled" } } },
      { $group: { _id: null, revenue: { $sum: "$totalAmount" } } },
    ]),
    Order.find().sort({ createdAt: -1 }).limit(5).populate("user", "name"),
  ]);

  const ordersByStatus = await Order.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 } } },
  ]);

  res.json({
    totalProducts,
    outOfStock,
    totalOrders,
    totalUsers,
    totalRevenue: revenueAgg[0]?.revenue || 0,
    ordersByStatus,
    recentOrders,
  });
}
