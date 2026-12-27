import express from "express";
import asyncHandler from "../middleware/asyncHandler.js";
import Offer from "../models/Offer.js";
import ThemeSetting from "../models/ThemeSetting.js";
import { protect, admin, blockDemoAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// @desc    Get global theme & festival scheduler settings (Public)
// @route   GET /api/offers/theme-settings
router.get(
  "/theme-settings",
  asyncHandler(async (req, res) => {
    let settings = await ThemeSetting.findOne({ singletonKey: "global" });
    if (!settings) {
      settings = await ThemeSetting.create({ singletonKey: "global", mode: "auto" });
    }
    res.json({ success: true, data: settings });
  })
);

// @desc    Update global theme & festival scheduler settings (Super Admin only)
// @route   PUT /api/offers/theme-settings
router.put(
  "/theme-settings",
  protect,
  admin,
  blockDemoAdmin,
  asyncHandler(async (req, res) => {
    const { mode, manualThemeId, customSchedules, seasonOverrides } = req.body;
    const settings = await ThemeSetting.findOneAndUpdate(
      { singletonKey: "global" },
      {
        $set: {
          ...(mode ? { mode } : {}),
          ...(manualThemeId !== undefined ? { manualThemeId } : {}),
          ...(customSchedules !== undefined ? { customSchedules } : {}),
          ...(seasonOverrides !== undefined ? { seasonOverrides } : {}),
        },
      },
      { new: true, upsert: true }
    );
    res.json({ success: true, data: settings });
  })
);

// @desc    Get currently active & non-expired offers (Public)
// @route   GET /api/offers/active
router.get(
  "/active",
  asyncHandler(async (req, res) => {
    const now = new Date();
    const offers = await Offer.find({
      isActive: true,
      startDate: { $lte: now },
      expiryDate: { $gte: now },
    })
      .populate("destinations", "name slug")
      .sort("-createdAt");

    res.json({ success: true, count: offers.length, data: offers });
  })
);

// @desc    Get all offers (Admin)
// @route   GET /api/offers
router.get(
  "/",
  protect,
  admin,
  asyncHandler(async (req, res) => {
    const offers = await Offer.find()
      .populate("destinations", "name slug")
      .sort("-createdAt");

    res.json({ success: true, count: offers.length, data: offers });
  })
);

// @desc    Create a new offer (Super Admin only)
// @route   POST /api/offers
router.post(
  "/",
  protect,
  admin,
  blockDemoAdmin,
  asyncHandler(async (req, res) => {
    const offer = await Offer.create(req.body);
    res.status(201).json({ success: true, data: offer });
  })
);

// @desc    Update an offer (Super Admin only)
// @route   PUT /api/offers/:id
router.put(
  "/:id",
  protect,
  admin,
  blockDemoAdmin,
  asyncHandler(async (req, res) => {
    const offer = await Offer.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!offer) {
      res.status(404);
      throw new Error("Offer not found");
    }
    res.json({ success: true, data: offer });
  })
);

// @desc    Delete an offer (Super Admin only)
// @route   DELETE /api/offers/:id
router.delete(
  "/:id",
  protect,
  admin,
  blockDemoAdmin,
  asyncHandler(async (req, res) => {
    const offer = await Offer.findByIdAndDelete(req.params.id);
    if (!offer) {
      res.status(404);
      throw new Error("Offer not found");
    }
    res.json({ success: true, message: "Offer removed" });
  })
);

export default router;
