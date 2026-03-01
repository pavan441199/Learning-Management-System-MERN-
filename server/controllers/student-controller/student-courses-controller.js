const StudentCourse = require("../../models/Student-Course")
const getCoursesByStudentId = async (req, res) => {
    try {
        const { studentId } = req.params;
        const studentBoughtCourses = await StudentCourse.findOne({ userId: studentId });
        res.status(200).json(
            {
                success: true,
                message: "Student bought courses",
                data: studentBoughtCourses.courses
            }
        );

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}
module.exports = {
    getCoursesByStudentId
}
