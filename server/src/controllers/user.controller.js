import Blog from "../models/blog.model.js";
import Report from "../models/report.model.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js"

const getAllBlog = asyncHandler(async (req, res) => {
    const blogs = await Blog.find({}).select("-imageKitFileId").lean();
    return res.json(new ApiResponse(200, blogs, "All blogs fetched successfully."))
})

const getAllReport = asyncHandler(async (req, res) => {
    const reports = await Report.find({}).select("-imageKitFileId").lean();
    return res.json(new ApiResponse(200, reports, "All annual reports fetched successfully."))
})

export { getAllBlog, getAllReport }
