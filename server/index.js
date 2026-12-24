import "./src/config/env.js"

import connectDB from "./src/db/db.js";

import app from "./src/app.js";

connectDB().then(() => {

    app.listen(process.env.PORT, () => {
        console.log("server running", process.env.PORT)
    })

}).catch((err) => {
    console.log("connection failed", err?.message)
})


