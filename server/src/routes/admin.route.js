import express from "express"
import { addBlog, updateBlog, deleteBlog, addReport, updateReport, deleteReport } from "../controllers/admin.controller.js";
import { upload } from "../middleware/multer.middleware.js";
import { verifyAdmin } from "../middleware/admin.middleware.js";

const AdminRouter = express.Router();

AdminRouter.use(verifyAdmin)

AdminRouter.post("/add-blog", upload.single("blogimage"), addBlog)
AdminRouter.patch("/update-blog/:id", upload.single("blogimage"), updateBlog)
AdminRouter.delete("/delete-blog/:id", deleteBlog)

AdminRouter.post("/add-report", upload.single("pdf"), addReport)
AdminRouter.patch("/update-report/:id", upload.single("pdf"), updateReport)
AdminRouter.delete("/delete-report/:id", deleteReport)

export default AdminRouter;
