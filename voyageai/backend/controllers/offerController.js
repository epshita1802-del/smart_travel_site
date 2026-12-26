import asyncHandler from "../middleware/asyncHandler.js";
import Offer from "../models/Offer.js";

// @desc    Get currently active & non-expired offers
// @route   GET /api/offers/active
// @access  Public
export const getActiveOffers = asyncHandler(async (req, res) => {
  const now = new Date();
  const offers = await Offer.find({
    isActive: true,
    startDate: { $lte: now },
    expiryDate: { $gte: now },
  })
    .populate("destinations", "name slug country coverImage averageBudget")
    .sort({ createdAt: -1 });

  res.json({ success: true, data: offers });
});

// @desc    Get all offers (Admin)
// @route   GET /api/offers
// @access  Private/Admin
export const getAllOffers = asyncHandler(async (req, res) => {
  const offers = await Offer.find()
    .populate("destinations", "name slug")
    .sort({ createdAt: -1 });

  res.json({ success: true, data: offers });
});

// @desc    Create new offer
// @route   POST /api/offers
// @access  Private/Admin
export const createOffer = asyncHandler(async (req, res) => {
  const offer = await Offer.create(req.body);
  const populated = await offer.populate("destinations", "name slug");
  res.status(201).json({ success: true, data: populated });
});

// @desc    Update offer
// @route   PUT /api/offers/:id
// @access  Private/Admin
export const updateOffer = asyncHandler(async (req, res) => {
  const offer = await Offer.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).populate("destinations", "name slug");

  if (!offer) {
    res.status(404);
    throw new Error("Offer not found");
  }

  res.json({ success: true, data: offer });
});

// @desc    Delete offer
// @route   DELETE /api/offers/:id
// @access  Private/Admin
export const deleteOffer = asyncHandler(async (req, res) => {
  const offer = await Offer.findById(req.params.id);
  if (!offer) {
    res.status(404);
    throw new Error("Offer not found");
  }
  await offer.deleteOne();
  res.json({ success: true, message: "Offer removed" });
});
