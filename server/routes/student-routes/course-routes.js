
const express = require("express");
const router = express.Router();
const { getAllStudentViewCourses, getAllStudentViewCoursesDetails, getStudentBoughtCourses } = require("../../controllers/student-controller/course-controller");

router.get("/get", getAllStudentViewCourses);
router.get("/get/details/:id", getAllStudentViewCoursesDetails);
router.get("/student-bought-courses/:id/:studentId", getStudentBoughtCourses);

module.exports = router;