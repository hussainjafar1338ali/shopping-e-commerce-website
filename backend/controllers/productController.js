import Product from "../models/Product.js";

// GET /api/products  — public, supports filters/search/sort/pagination
export async function listProducts(req, res) {
  const {
    category, size, color, brand, tag, minPrice, maxPrice,
    search, sort, page = 1, limit = 20, includeHidden,
  } = req.query;

  const filter = {};
  if (!includeHidden) filter.isVisible = true;
  if (category) filter.category = category;
  if (size) filter.sizes = size;
  if (color) filter["colors.name"] = color;
  if (brand) filter.brand = brand;
  if (tag) filter.tags = tag;
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }
  if (search) filter.$text = { $search: search };

  const sortMap = {
    "price-low": { price: 1 },
    "price-high": { price: -1 },
    newest: { createdAt: -1 },
    rating: { rating: -1 },
  };

  const skip = (Number(page) - 1) * Number(limit);

  const [items, total] = await Promise.all([
    Product.find(filter).sort(sortMap[sort] || { createdAt: -1 }).skip(skip).limit(Number(limit)),
    Product.countDocuments(filter),
  ]);

  res.json({ items, total, page: Number(page), pages: Math.ceil(total / limit) });
}

export async function getProduct(req, res) {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
}

// ADMIN --------------------------------------------------------

export async function createProduct(req, res) {
  const product = await Product.create(req.body);
  res.status(201).json(product);
}

export async function updateProduct(req, res) {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
}

export async function deleteProduct(req, res) {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json({ message: "Product deleted" });
}

export async function toggleVisibility(req, res) {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  product.isVisible = !product.isVisible;
  await product.save();
  res.json(product);
}

export async function updateStock(req, res) {
  const { stock } = req.body;
  const product = await Product.findByIdAndUpdate(req.params.id, { stock }, { new: true });
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
}

// GET /api/products/admin/inventory
export async function inventoryReport(req, res) {
  const [total, outOfStock, lowStock, products] = await Promise.all([
    Product.countDocuments(),
    Product.countDocuments({ stock: 0 }),
    Product.find({ $expr: { $lte: ["$stock", "$lowStockThreshold"] }, stock: { $gt: 0 } }).select("name stock lowStockThreshold"),
    Product.find().select("name stock lowStockThreshold category"),
  ]);
  res.json({
    totalProducts: total,
    outOfStockCount: outOfStock,
    lowStockCount: lowStock.length,
    lowStockProducts: lowStock,
    allProducts: products,
  });
}
