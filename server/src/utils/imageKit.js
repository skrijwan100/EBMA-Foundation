import imagekit from '../config/imagekit/config.js';
import { ApiError } from './apiError.js';

const uploadToImageKit = async (fileBuffer, fileName, folder = '/') => {
    try {
        const upload = await imagekit.upload({ file: fileBuffer, fileName, folder });
        if (upload?.url && upload.fileId) return upload;
        await deleteFromImageKit(upload?.fileId);
    } catch (error) {
        console.error("ImageKit upload failed", error.message);
    }
    throw new ApiError(502, "Could not upload the file to ImageKit.");
};

const deleteFromImageKit = async (fileId) => {
    if (!fileId) return;

    try {
        await imagekit.deleteFile(fileId);
    } catch (error) {
        // The database change has already completed. Keep the id for cleanup.
        console.error("ImageKit cleanup failed", fileId, error.message);
    }
};

export { uploadToImageKit, deleteFromImageKit };
