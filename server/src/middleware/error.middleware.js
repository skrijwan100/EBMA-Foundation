import multer from "multer";
import { ApiError } from "../utils/apiError.js";

const errorHandler = (err, req, res, next) => {
    if (res.headersSent) return next(err);
    if (err instanceof multer.MulterError) {
        err = new ApiError(err.code === "LIMIT_FILE_SIZE" ? 413 : 400, err.message);
    }
    if (err.name === "VersionError") {
        err = new ApiError(409, "The record has changed. Refresh and try again.");
    }
    const statusCode = err.statusCode || err.status || 500;
    if (statusCode >= 500) console.error(err);
    res.status(statusCode).json({
        success: false,
        message: statusCode >= 500 && !(err instanceof ApiError) ? "Internal Server Error" : err.message,
        errors: err instanceof ApiError ? err.errors : [],
    });
}; 

export default errorHandler;
