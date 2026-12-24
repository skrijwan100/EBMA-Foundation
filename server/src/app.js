
import express from 'express'
import cors from "cors"
import cookieParser from "cookie-parser"
import errorHandler from './middleware/error.middleware.js';
import AdminRouter from './routes/admin.route.js';
import UserRouter from './routes/user.route.js';
const app = express();
app.use(cors({
    origin: true,
    credentials: true
}));
app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded())
app.use(express.static("public"))

app.use("/api/v1/admin", AdminRouter)
app.use("/api/v1/user", UserRouter)

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to Ngo API................."
    })
})
app.use(errorHandler)
export default app;
