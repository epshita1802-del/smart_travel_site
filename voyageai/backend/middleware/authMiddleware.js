import jwt from "jsonwebtoken";
import asyncHandler from "./asyncHandler.js";
import User from "../models/User.js";

const DEMO_ADMIN_EMAIL = "admin@voyageai.com";

export const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    res.status(401);
    throw new Error("Not authorized, no token provided");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      res.status(401);
      throw new Error("Not authorized, user not found");
    }

    if (!req.user.isActive) {
      res.status(403);
      throw new Error("Your account has been deactivated");
    }

    next();
  } catch (error) {
    res.status(401);
    throw new Error("Not authorized, token invalid or expired");
  }
});

export const admin = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    res.status(403);
    throw new Error("Not authorized as an admin");
  }

  const isDemoAdmin = req.user.email?.toLowerCase() === DEMO_ADMIN_EMAIL;
  const isWriteRequest = ["POST", "PUT", "PATCH", "DELETE"].includes(req.method);

  if (isDemoAdmin && isWriteRequest) {
    res.status(403);
    throw new Error(
      "Demo Admin is in safe preview mode — adding, editing, or deleting live data is disabled."
    );
  }

  next();
};
