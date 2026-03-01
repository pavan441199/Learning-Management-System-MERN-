const express = require("express");
const { getCurrentCourseProgress, markCurrentLectureAsViewed, resetCurrentCourseProgress } = require("../../controllers/student-controller/course-controller-progress");
const router = express.Router();


router.get("/get/:userId/:courseId",getCurrentCourseProgress);
router.post("/mark-viewed", markCurrentLectureAsViewed);
router.post("/reset", resetCurrentCourseProgress);


module.exports = router;