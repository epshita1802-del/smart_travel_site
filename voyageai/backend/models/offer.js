import mongoose from "mongoose";

const offerSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    promoLabel: { type: String, default: "Festival Offer", trim: true },
    promoCode: { type: String, required: true, uppercase: true, trim: true },
    themeKey: { type: String, default: "all" },
    destinations: [{ type: mongoose.Schema.Types.ObjectId, ref: "Destination" }],
    applyToAllDestinations: { type: Boolean, default: false },
    discountType: { type: String, enum: ["percentage", "fixed"], default: "percentage" },
    discountValue: { type: Number, required: true, min: 1 },
    categoryDiscounts: {
      solo: { type: Number, default: 0 },
      couple: { type: Number, default: 0 },
      family: { type: Number, default: 0 },
    },
    startDate: { type: Date, required: true },
    expiryDate: { type: Date, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Offer", offerSchema);
