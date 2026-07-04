import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, default: "Muskan & Raj" },
    description: { type: String, default: "" },
    category: {
      type: String,
      required: true,
      enum: ["Men", "Women", "Boys", "Girls", "Kids", "Party Wear"],
    },
    price: { type: Number, required: true },
    discountPercent: { type: Number, default: 0, min: 0, max: 90 },
    sizes: [{ type: String, enum: ["XS", "S", "M", "L", "XL", "XXL"] }],
    colors: [{ name: String, hex: String }],
    fabric: { type: String, default: "" },
    stock: { type: Number, default: 0, min: 0 },
    lowStockThreshold: { type: Number, default: 5 },
    images: [{ url: String, publicId: String }],
    videos: [{ url: String, publicId: String }],
    tags: [{ type: String, enum: ["New Arrival", "Trending", "Best Seller", "Sale"] }],
    isVisible: { type: Boolean, default: true },
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
  },
  { timestamps: true }
);

productSchema.virtual("finalPrice").get(function () {
  return Math.round(this.price * (1 - this.discountPercent / 100));
});
productSchema.set("toJSON", { virtuals: true });
productSchema.set("toObject", { virtuals: true });

productSchema.index({ name: "text", brand: "text", description: "text" });

export default mongoose.model("Product", productSchema);
