
const mongoose = require("mongoose");

const LectureSchema = new mongoose.Schema({
    title: String,
    videoUrl: String,
    public_id: String,
    isFreePreview: Boolean,
})

const CourseSchema = new mongoose.Schema({
    instructorId: String,
    instructorName: String,
    date: Date,
    title: String,
    category: String,
    level: String,
    primaryLanguage: String,
    subtitle: String,
    description: String,
    image: String,
    welcomeMessage: String,
    pricing: Number,
    objectives: String,
    students: [
        {
            studentId: String,
            studentName: String,
            studentEmail: String,
            paidAmount: Number,

        }
    ],
    curriculum: [LectureSchema],
    isPublished: Boolean,
})

module.exports = mongoose.models.Course || mongoose.model("Course", CourseSchema);