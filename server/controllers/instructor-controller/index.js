

const Course = require("../../models/Course");
const addNewCourse = async (req, res) => {

    try{

        const courseData = req.body;
        const newlyCreatedCourse = new Course(courseData);
        const savedCourse = await newlyCreatedCourse.save();
        if(savedCourse){
        res.status(201).json({
            success : true,
            message : "Course created successfully",
            data : savedCourse,
        })}else{
            res.status(500).json({
                success : false,
                message : "Failed to create course",
            })
        }


    }catch(error){
        console.log(error);
        res.status(500).json({
            success : false,
            message : "Failed to add new course",
            error : error.message,
        })
    }
}

const getAllCourses = async (req, res) => {


    try{
         const coursesList = await Course.find({});
         if(coursesList){
         res.status(200).json({
            success : true,
            message : "Courses fetched successfully",
            data : coursesList,
        }) 
         }else{
            res.status(404).json({
                success : false,
                message : "No courses found",
            })
         }
    }catch(error){
        console.log(error);
        res.status(500).json({
            success : false,
            message : "Failed to get courses",
            error : error.message,
        })
    }
}

const getCourseDetails = async (req, res) => {
 
    try{
        const { id } = req.params;
        const courseDetails = await Course.findById(id);
        if(courseDetails){  
            res.status(200).json({
                success : true,
                message : "Course details fetched successfully",
                data : courseDetails,
            })
        }else{
            res.status(404).json({
                success : false,
                message : "Course not found",
            })
        }

    }catch(error){
        console.log(error);
        res.status(500).json({
            success : false,
            message : "Failed to get course details",
            error : error.message,
        })
    }
}

const updateCourseById = async (req, res) => {
    try{

        const { id } = req.params;
        const updatedCourseData = req.body;
        const updatedCourse = await Course.findByIdAndUpdate(id ,updatedCourseData, { new : true });
        if(updatedCourse){
            res.status(200).json({
                success : true,
                message : "Course updated successfully",
                data : updatedCourse,
            })
        }else{
            res.status(404).json({
                success : false,
                message : "Course not found",
            })
        }
    }catch(error){
        console.log(error);
        res.status(500).json({
            success : false,
            message : "Failed to update course details",
            error : error.message,
        })
    }
}

module.exports = {
    addNewCourse,
    getAllCourses,
    getCourseDetails,
    updateCourseById,
}