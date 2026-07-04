import Banner from "../models/Banner.js";

export async function listBanners(req, res) {
  const banners = await Banner.find({ isActive: true }).sort({ position: 1 });
  res.json(banners);
}

export async function listAllBanners(req, res) {
  const banners = await Banner.find().sort({ position: 1 });
  res.json(banners);
}

export async function createBanner(req, res) {
  const banner = await Banner.create(req.body);
  res.status(201).json(banner);
}

export async function updateBanner(req, res) {
  const banner = await Banner.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!banner) return res.status(404).json({ message: "Banner not found" });
  res.json(banner);
}

export async function deleteBanner(req, res) {
  await Banner.findByIdAndDelete(req.params.id);
  res.json({ message: "Banner deleted" });
}
