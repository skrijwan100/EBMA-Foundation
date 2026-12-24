import express from "express"
import { getAllBlog, getAllReport } from "../controllers/user.controller.js";

const UserRouter = express.Router();

UserRouter.get("/all-blog", getAllBlog)
UserRouter.get("/all-report", getAllReport)

export default UserRouter;
