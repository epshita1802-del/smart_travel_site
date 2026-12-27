import asyncHandler from "../middleware/asyncHandler.js";
import Booking from "../models/Booking.js";
import Tour from "../models/Tour.js";
import Offer from "../models/Offer.js";

// Built-in Festival & Seasonal Promo Codes (matches frontend themes)
const THEME_PROMO_RATES = {
  DIWALI25: 25,
  HOLI20: 20,
  RAKHI15: 15,
  BHAIDOOJ15: 15,
  LOHRI20: 20,
  BAPPA18: 18,
  NAVRATRI20: 20,
  VIJAYA18: 18,
  MOON22: 22,
  KITE15: 15,
  KRISHNA18: 18,
  EID20: 20,
  BAISAKHI20: 20,
  ONAM22: 22,
  PONGAL18: 18,
  SUMMER20: 20,
  WINTER22: 22,
  SPRING15: 15,
  MONSOON20: 20,
  AUTUMN18: 18,
  XMAS25: 25,
  NEWYEAR25: 25,
  LOVE20: 20,
  SPOOKY18: 18,
  MOM20: 20,
  DAD18: 18,
  KIDS20: 20,
  EXPLORE25: 25,
};

// @desc    Create a booking (with Solo/Couple/Family & Promo Code verification)
// @route   POST /api/bookings
// @access  Private
export const createBooking = asyncHandler(async (req, res) => {
  const {
    tourId,
    travelDate,
    numOfTravelers,
    contactPhone,
    specialRequests,
    travelerCategory,
    promoCode,
  } = req.body;

  const tour = await Tour.findById(tourId);
  if (!tour) {
    res.status(404);
    throw new Error("Tour not found");
  }

  if (!travelDate || !numOfTravelers || !contactPhone) {
    res.status(400);
    throw new Error("Please provide travel date, number of travelers and contact phone");
  }

  const travelers = Number(numOfTravelers);
  const category = ["solo", "couple", "family"].includes(travelerCategory)
    ? travelerCategory
    : travelers === 1
    ? "solo"
    : travelers === 2
    ? "couple"
    : "family";

  const unitPrice = Number(tour.discountPrice > 0 ? tour.discountPrice : tour.price);
  const subtotal = unitPrice * travelers;

  let discountAmount = 0;
  const cleanCode = (promoCode || "").trim().toUpperCase();

  if (cleanCode) {
    const now = new Date();
    // 1. Check active admin-created MongoDB offers first
    const dbOffer = await Offer.findOne({
      promoCode: cleanCode,
      isActive: true,
      startDate: { $lte: now },
      expiryDate: { $gte: now },
    });

    if (dbOffer) {
      const destMatches =
        dbOffer.applyToAllDestinations ||
        dbOffer.destinations.some((dId) => dId.toString() === tour.destination?.toString());

      if (destMatches) {
        const catRate = Number(dbOffer.categoryDiscounts?.[category] || 0);
        const rate = catRate > 0 ? catRate : Number(dbOffer.discountValue || 0);

        if (dbOffer.discountType === "fixed") {
          discountAmount = Math.min(subtotal, rate);
        } else {
          discountAmount = Math.round((subtotal * rate) / 100);
        }
      }
    } else if (THEME_PROMO_RATES[cleanCode]) {
      // 2. Fallback to built-in festival/seasonal promo code with group tier bonus
      const baseRate = THEME_PROMO_RATES[cleanCode];
      const bonus = category === "family" ? 5 : category === "couple" ? 3 : 0;
      discountAmount = Math.round((subtotal * (baseRate + bonus)) / 100);
    }
  }

  const totalPrice = Math.max(0, subtotal - discountAmount);

  // Append applied promo summary to specialRequests so user & admin both see it in booking records
  const promoNote =
    discountAmount > 0
      ? `[Promo ${cleanCode} (${category.toUpperCase()}) applied: -₹${discountAmount.toLocaleString("en-IN")}]`
      : "";
  const combinedRequests = [specialRequests?.trim(), promoNote].filter(Boolean).join(" ");

  const booking = await Booking.create({
    user: req.user._id,
    tour: tourId,
    travelDate,
    numOfTravelers: travelers,
    totalPrice,
    contactPhone,
    specialRequests: combinedRequests,
  });

  const populated = await booking.populate("tour", "title coverImage price duration");

  res.status(201).json({ success: true, data: populated });
});

// @desc    Get logged-in user's bookings
// @route   GET /api/bookings/my
// @access  Private
export const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id })
    .populate({
      path: "tour",
      select: "title coverImage price duration destination",
      populate: { path: "destination", select: "name country" },
    })
    .sort("-createdAt");

  res.json({ success: true, count: bookings.length, data: bookings });
});

// @desc    Cancel a booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
export const cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    res.status(404);
    throw new Error("Booking not found");
  }

  if (booking.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    res.status(403);
    throw new Error("Not authorized to cancel this booking");
  }

  if (booking.status === "cancelled") {
    res.status(400);
    throw new Error("Booking is already cancelled");
  }

  booking.status = "cancelled";
  booking.cancelReason = req.body.reason || "Cancelled by user";
  await booking.save();

  res.json({ success: true, data: booking });
});

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private/Admin
export const getAllBookings = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const query = {};
  if (status) query.status = status;

  const bookings = await Booking.find(query)
    .populate("user", "name email")
    .populate("tour", "title coverImage price")
    .sort("-createdAt");

  res.json({ success: true, count: bookings.length, data: bookings });
});

// @desc    Update booking status (admin)
// @route   PUT /api/bookings/:id/status
// @access  Private/Admin
export const updateBookingStatus = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    res.status(404);
    throw new Error("Booking not found");
  }

  booking.status = req.body.status || booking.status;
  booking.paymentStatus = req.body.paymentStatus || booking.paymentStatus;
  await booking.save();

  res.json({ success: true, data: booking });
});
