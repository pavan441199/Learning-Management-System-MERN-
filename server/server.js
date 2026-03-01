require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const authRouter = require("./routes/auth-routes/auth-router");
const mediaRouter = require("./routes/instructor-routes/media-routes");
const courseRouter = require("./routes/instructor-routes/course-router");
const studentCourseRouter = require("./routes/student-routes/course-routes");
const orderRouter = require("./routes/student-routes/order-routes");
const studentBoughtCourseRouter = require("./routes/student-routes/student-courses-routes");
const courseProgressRouter = require("./routes/student-routes/course-progress-routes");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;


app.use(cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
}))

app.use(express.json());

// MongoDB connection
mongoose.connect(MONGO_URI)
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((error) => {
        console.log("Failed to connect to MongoDB", error);
    });


//routes configuration    
app.use("/auth", authRouter);
app.use("/media", mediaRouter);
app.use("/instructor/course", courseRouter);
app.use("/student/course", studentCourseRouter);
app.use("/order", orderRouter);
app.use("/student/bought", studentBoughtCourseRouter);
app.use("/student/progress", courseProgressRouter);


//error handler
app.use((err, req, res, next) => {
    console.log(err.stack);
    res.status(500).json({
        message: "Something went wrong",
        success: false,
    });

})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});