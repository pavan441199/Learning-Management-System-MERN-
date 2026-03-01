import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import CourseCurriculum from "@/components/instructor-view/courses/add-new-course/course-curriculum";
import CourseLandingPage from "@/components/instructor-view/courses/add-new-course/course-landing-page";
import CourseSettingPage from "@/components/instructor-view/courses/add-new-course/course-setting";
import { useContext, useEffect, useState } from "react";
import { InstructorContext } from "@/context/instructor-context";
import { AuthContext } from "@/context/auth-context";
import { addNewCourseService, fetchInstructorCourseDetailsService, updateCourseByIdService } from "@/services";
import {
  courseCurriculumInitialFormData,
  initialCourseLandingFormData,
} from "@/config";
import { useNavigate, useParams } from "react-router-dom";


function AddNewCoursePage() {
  const {
    courseCurriculumFormData,
    courseLandingFormData,
    setCourseLandingFormData,
    setCourseCurriculumFormData,
    currentEditedCourseId,
    setCurrentEditedCourseId,
  } = useContext(InstructorContext);
  const { auth } = useContext(AuthContext);
  const navigate = useNavigate();
  const params = useParams();
  const [formTrigger, setFormTrigger] = useState(false);



  function isEmpty(value) {
    if (Array.isArray(value)) {
      return value.length === 0;
    }
    return value === "" || value === null || value === undefined;
  }

  function validateFormData() {
    for (const key in courseLandingFormData) {
      if (isEmpty(courseLandingFormData[key])) {
        return false;
      }
    }

    let hasFreePreview = false;

    for (const item of courseCurriculumFormData) {
      if (
        isEmpty(item.title) ||
        isEmpty(item.videoUrl) ||
        isEmpty(item.public_id)
      ) {
        return false;
      }

      if (item.isFreePreview) {
        hasFreePreview = true; //found at least one free preview
      }
    }

    return hasFreePreview;
  }


  async function handleCreateCourse() {
    const courseFinalFormData = {
      instructorId: auth?.user?._id,
      instructorName: auth?.user?.userName,
      date: new Date(),
      ...courseLandingFormData,
      students: [],
      curriculum: courseCurriculumFormData,
      isPublished: true,
    };
    const response = currentEditedCourseId !== null ?
      await updateCourseByIdService(currentEditedCourseId, courseFinalFormData) :
      await addNewCourseService(courseFinalFormData);

    if (response?.success) {
      setCourseLandingFormData(initialCourseLandingFormData);
      setCourseCurriculumFormData(courseCurriculumInitialFormData);
      alert("Course created successfully");
      setCurrentEditedCourseId(null);
      navigate(-1);
    }
  }


  async function fetchCurrentCourseDetails() {
    const response = await fetchInstructorCourseDetailsService(
      currentEditedCourseId
    );

    if (response?.success) {
      const setCourseFormData = Object.keys(
        initialCourseLandingFormData
      ).reduce((acc, key) => {
        acc[key] = response?.data[key] || initialCourseLandingFormData[key];

        return acc;
      }, {});

      console.log(setCourseFormData, response?.data, "setCourseFormData");
      setCourseLandingFormData(setCourseFormData);
      setCourseCurriculumFormData(response?.data?.curriculum);
    }

    console.log(response, "response");
  }

  useEffect(() => {
    setFormTrigger(!formTrigger);
  }, [courseLandingFormData, courseCurriculumFormData]);

  useEffect(() => {
    if (currentEditedCourseId) fetchCurrentCourseDetails();
  }, [currentEditedCourseId])

  useEffect(() => {
    if (params?.courseId) {
      setCurrentEditedCourseId(params?.courseId);
    } else {
      setCurrentEditedCourseId(null);
      setCourseLandingFormData(initialCourseLandingFormData);
      setCourseCurriculumFormData(courseCurriculumInitialFormData);
    }
  }, [params?.courseId])

  return (
    <div className="mx-auto container p-4">
      <div className="flex justify-between">
        <h1 className="text-3xl font-extrabold mb-5"> Create New Course</h1>
        <Button
          disabled={!validateFormData()}
          className="text-sm tracking-wider font-bold px-8"
          onClick={handleCreateCourse}
        >
          SUBMIT
        </Button>
      </div>
      <Card>
        <CardContent>
          <div className="container mx-auto p-4">
            <Tabs defaultValue="curriculum" className="space-y-4">
              <TabsList>
                <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                <TabsTrigger value="course-landing-page">
                  Course Landing Page
                </TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>
              <TabsContent value="curriculum">
                <CourseCurriculum />
              </TabsContent>
              <TabsContent value="course-landing-page">
                <CourseLandingPage />
              </TabsContent>
              <TabsContent value="settings">
                <CourseSettingPage />
              </TabsContent>
            </Tabs>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default AddNewCoursePage;
