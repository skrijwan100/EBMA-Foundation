import mongoose from "mongoose";
import Blog from "../models/blog.model.js";
import Report from "../models/report.model.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadToImageKit, deleteFromImageKit } from "../utils/imageKit.js";

function checkId(id) {
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw new ApiError(400, "Invalid id.");
    }
}

function requiredText(value, field) {
    if (typeof value !== "string" || !value.trim()) {
        throw new ApiError(400, `${field} is required.`);
    }
    return value.trim();
}

async function saveWithUpload(document, file, urlField, folder) {
    if (!file) return document.save();

    const oldFileId = document.imageKitFileId;
    const upload = await uploadToImageKit(file.buffer, file.originalname, folder);
    document[urlField] = upload.url;
    document.imageKitFileId = upload.fileId;

    try {
        await document.save();
    } catch (error) {
        await deleteFromImageKit(upload.fileId);
        throw error;
    }

    await deleteFromImageKit(oldFileId);
}

async function saveBlog(blog, file) {
    if (file && (!file.mimetype.startsWith("image/") || !file.size)) {
        throw new ApiError(400, "Choose an image for the blog.");
    }
    await saveWithUpload(blog, file, "blogImageLink", "/blogs");
}

const addBlog = asyncHandler(async (req, res) => {
    const { blogTitel, blogContent } = req.body || {};
    if (!req.file) throw new ApiError(400, "Upload an image for the blog.");

    const blog = new Blog({
        blogTitel: requiredText(blogTitel, "Blog title"),
        blogContent: requiredText(blogContent, "Blog content")
    })
    await saveBlog(blog, req.file);
    return res.status(201).json(new ApiResponse(201, blog, "Blog created successfully."))
})

const updateBlog = asyncHandler(async (req, res) => {
    const { id } = req.params;
    checkId(id);
    const { blogTitel, blogContent } = req.body || {};
    if (blogTitel === undefined && blogContent === undefined && !req.file) {
        throw new ApiError(400, "Provide a blog title, content or image.");
    }

    const blog = await Blog.findById(id);
    if (!blog) throw new ApiError(404, "Blog not found.");

    if (blogTitel !== undefined) blog.blogTitel = requiredText(blogTitel, "Blog title");
    if (blogContent !== undefined) blog.blogContent = requiredText(blogContent, "Blog content");
    await saveBlog(blog, req.file);
    return res.json(new ApiResponse(200, blog, "Blog updated successfully."))
})

const deleteBlog = asyncHandler(async (req, res) => {
    const { id } = req.params;
    checkId(id);
    const blog = await Blog.findByIdAndDelete(id);
    if (!blog) throw new ApiError(404, "Blog not found.");

    await deleteFromImageKit(blog.imageKitFileId);
    return res.json(new ApiResponse(200, null, "Blog deleted successfully."))
})

async function saveReport(report, file) {
    if (file && (file.mimetype !== "application/pdf" || file.buffer.toString("latin1", 0, 5) !== "%PDF-")) {
        throw new ApiError(400, "Choose a PDF for the annual report.");
    }
    await saveWithUpload(report, file, "pdfUrl", "/annual-reports");
}

const addReport = asyncHandler(async (req, res) => {
    if (!req.file) throw new ApiError(400, "Upload the annual report PDF.");

    const report = new Report({
        reportText: requiredText(req.body?.reportText, "Report text")
    })
    await saveReport(report, req.file);
    return res.status(201).json(new ApiResponse(201, report, "Annual report created successfully."))
})

const updateReport = asyncHandler(async (req, res) => {
    const { id } = req.params;
    checkId(id);
    const { reportText } = req.body || {};
    if (reportText === undefined && !req.file) {
        throw new ApiError(400, "Provide report text or a PDF.");
    }

    const report = await Report.findById(id);
    if (!report) throw new ApiError(404, "Annual report not found.");

    if (reportText !== undefined) report.reportText = requiredText(reportText, "Report text");
    await saveReport(report, req.file);
    return res.json(new ApiResponse(200, report, "Annual report updated successfully."))
})

const deleteReport = asyncHandler(async (req, res) => {
    const { id } = req.params;
    checkId(id);
    const report = await Report.findByIdAndDelete(id);
    if (!report) throw new ApiError(404, "Annual report not found.");

    await deleteFromImageKit(report.imageKitFileId);
    return res.json(new ApiResponse(200, null, "Annual report deleted successfully."))
})

export { addBlog, updateBlog, deleteBlog, addReport, updateReport, deleteReport }
