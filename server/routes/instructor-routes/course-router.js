const express = require("express");
const router = express.Router();
const {
  addNewCourse,
  getAllCourses,
  getCourseDetails,
  updateCourseById,
} = require("../../controllers/instructor-controller");

router.post("/add", addNewCourse);
router.get("/get", getAllCourses);
router.get("/get/details/:id", getCourseDetails);
router.put("/update/:id", updateCourseById);

module.exports = router;
