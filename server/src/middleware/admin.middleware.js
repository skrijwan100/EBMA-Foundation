import { ApiError } from "../utils/apiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import Admin from "../models/admin.model.js";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

const verifyAdmin = asyncHandler(async (req, res, next) => {
    const token = req.cookies?.authToken || req.header("Authorization")?.replace("Bearer ", "");
    if (!token) {
        throw new ApiError(401, "Unauthorized")
    }

    const secret = process.env.JWT_SECRET || process.env.JWT_SERECT;
    if (!secret) throw new ApiError(500, "Admin authentication is not configured.");

    let decoded;
    try {
        decoded = jwt.verify(token, secret);
    } catch {
        throw new ApiError(401, "Invalid or expired token.");
    }
    const adminId = decoded?.userId || decoded?._id
    if (!mongoose.isObjectIdOrHexString(adminId)) throw new ApiError(401, "Unauthorized");

    const admin = await Admin.findById(adminId).select("-password");
    if (!admin) {
        throw new ApiError(401, "Unauthorized")
    }

    req.admin = admin
    next()
})

export { verifyAdmin }
