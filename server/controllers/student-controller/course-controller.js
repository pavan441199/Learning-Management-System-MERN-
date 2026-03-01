
const Course = require("../../models/course");
const StudentCourses = require("../../models/Student-Course");

const getAllStudentViewCourses = async (req, res) => {
    try {
        const {
            category = [],
            level = [],
            primaryLanguage = [],
            sortBy = "price-lowtohigh"
        } = req.query;
        let filters = {};
        if (category.length) {
            filters.category = { $in: category.split(",") }
        }
        if (level.length) {
            filters.level = { $in: level.split(",") }
        }
        if (primaryLanguage.length) {
            filters.primaryLanguage = { $in: primaryLanguage.split(",") }
        }

        let sort = {};
        switch (sortBy) {
            case "price-lowtohigh":
                sort.price = 1;
                break;
            case "price-high-to-low":
                sort.price = -1;
                break;
            case "rating-low-to-high":
                sort.rating = 1;
                break;
            case "rating-high-to-low":
                sort.rating = -1;
                break;
            case "title-a-z":
                sort.title = 1;
                break;
            case "title-z-a":
                sort.title = -1;
                break;

            default:
                sort.price = 1;
                break;
        }
        const courses = await Course.find(filters).sort(sort);
        res.status(200).json({
            success: true,
            message: "All student courses fetched successfully",
            data: courses
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured in getting all student courses"
        })
    }
}

const getAllStudentViewCoursesDetails = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id || id === "undefined" || id === "null") {
            return res.status(400).json({
                success: false,
                message: "Valid Course ID is required",
            });
        }
        const courseDetails = await Course.findById(id);
        if (!courseDetails) {
            return res.status(404).json({
                success: false,
                message: "Course not found",
                data: null
            })
        }

        res.status(200).json({
            success: true,
            message: "Course details fetched successfully",
            data: courseDetails
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured in getting all student courses details"
        })
    }
}

const getStudentBoughtCourses = async (req, res) => {
    try {
        const { id, studentId } = req.params;
        const studentCourse = await StudentCourses.findOne({
            userId: studentId
        })
        const ifStudentAlreadyBoughtCurrentCourse = studentCourse?.courses?.findIndex(item => item.courseId === id) > -1

        res.status(200).json({
            success: true,
            message: "Course details fetched successfully",
            data: ifStudentAlreadyBoughtCurrentCourse
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured in getting student course"
        })
    }
}

module.exports = { getAllStudentViewCourses, getAllStudentViewCoursesDetails, getStudentBoughtCourses }