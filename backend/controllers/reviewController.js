import Review from "../models/Review.js";
import Product from "../models/Product.js";

export async function listReviews(req, res) {
  const reviews = await Review.find({ product: req.params.productId }).sort({ createdAt: -1 });
  res.json(reviews);
}

export async function addReview(req, res) {
  const { rating, comment } = req.body;
  const review = await Review.create({
    product: req.params.productId,
    user: req.user?._id,
    name: req.user?.name || "Guest",
    rating,
    comment,
  });

  const stats = await Review.aggregate([
    { $match: { product: review.product } },
    { $group: { _id: "$product", avg: { $avg: "$rating" }, count: { $sum: 1 } } },
  ]);
  if (stats[0]) {
    await Product.findByIdAndUpdate(review.product, {
      rating: stats[0].avg,
      numReviews: stats[0].count,
    });
  }

  res.status(201).json(review);
}
