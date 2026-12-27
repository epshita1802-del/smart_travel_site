import mongoose from "mongoose";

const customScheduleSchema = new mongoose.Schema(
  {
    themeId: { type: String, required: true },
    occasion: { type: String, default: "" },
    startDate: { type: String, required: true },
    startTime: { type: String, default: "00:00" },
    endDate: { type: String, required: true },
    endTime: { type: String, default: "23:59" },
    enabled: { type: Boolean, default: true },
  },
  { _id: true }
);

const themeSettingSchema = new mongoose.Schema(
  {
    singletonKey: { type: String, default: "global", unique: true },
    mode: { type: String, enum: ["auto", "manual"], default: "auto" },
    manualThemeId: { type: String, default: "default" },
    customSchedules: { type: [customScheduleSchema], default: [] },
    seasonOverrides: {
      summerStart: { type: String, default: "" },
      summerEnd: { type: String, default: "" },
      winterStart: { type: String, default: "" },
      winterEnd: { type: String, default: "" },
    },
  },
  { timestamps: true }
);

export default mongoose.model("ThemeSetting", themeSettingSchema);
