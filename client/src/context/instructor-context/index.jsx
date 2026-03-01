

import { createContext } from "react";
import { initialCourseLandingFormData } from "@/config";
import { courseCurriculumInitialFormData } from "@/config";
import { useState } from "react";

export const InstructorContext = createContext(null);

export default function InstructorProvider({ children }) {
    const [courseLandingFormData, setCourseLandingFormData] = useState(initialCourseLandingFormData);
    const [courseCurriculumFormData, setCourseCurriculumFormData] = useState(courseCurriculumInitialFormData);
    const [mediaUploadProgressPercentage, setMediaUploadProgressPercentage] = useState(0)
    const [mediaUploadProgress, setMediaUploadProgress] = useState(false);
    const [instructorCourseList, setInstructorCourseList] = useState([]);
    const [currentEditedCourseId, setCurrentEditedCourseId] = useState(null);
    return (
        <InstructorContext.Provider value={{
            courseLandingFormData,
            setCourseLandingFormData,
            courseCurriculumFormData,
            setCourseCurriculumFormData,
            mediaUploadProgress,
            setMediaUploadProgress,
            mediaUploadProgressPercentage,
            setMediaUploadProgressPercentage,
            instructorCourseList,
            setInstructorCourseList,
            currentEditedCourseId,
            setCurrentEditedCourseId,

        }}>
            {children}
        </InstructorContext.Provider>
    )
}