import { courseCategories } from "@/config";
const banner = "/banner-img.png";
import { Button } from "@/components/ui/button";
import { useContext, useEffect } from "react";
import { StudentContext } from "@/context/student-context";
import { checkCoursePurchasedService, fetchAllStudentViewCourseListService } from "@/services";
import { AuthContext } from "@/context/auth-context";
import { useNavigate } from "react-router-dom";


function StudentHomePage() {

  const { studentViewCoursesList, setStudentViewCoursesList } = useContext(StudentContext);
  const { auth } = useContext(AuthContext);
  const navigate = useNavigate();
  async function fetchAllStudentViewCourses(paras) {
    const response = await fetchAllStudentViewCourseListService()
    if (response.success) {
      setStudentViewCoursesList(response.data)
    }
  }

  async function handleCourseNavigation(courseId) {
    const response = await checkCoursePurchasedService(courseId, auth?.user?._id)
    if (response?.success) {
      if (response?.data) {
        navigate(`/course-progress/${courseId}`)
      } else {
        navigate(`/courses/details/${courseId}`)
      }
    }
  }

  function handleCategoryNavigation(categoryId) {
    sessionStorage.removeItem("filters")
    const currentFilters = {
      category: [categoryId]
    }
    sessionStorage.setItem("filters", JSON.stringify(currentFilters))
    navigate("/courses")
  }

  useEffect(() => {
    fetchAllStudentViewCourses()
  }, [])
  return (
    <div className="min-h-screen bg-white">
      <section className="flex flex-col lg:flex-row items-center justify-between py-8 px-4 lg:px-8">
        <div className="lg:w-1/2 lg:pr-12">
          <h1 className="text-4xl font-bold mb-4">Learning thet gets you</h1>
          <p className="text-xl">
            Skills for your present and your future. Get Started with US
          </p>
        </div>
        <div className="lg:w-full mb-8 lg:mb-0">
          <img
            src={banner}
            width={600}
            height={400}
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </div>
      </section>
      <section className="py-8 px-4 lg:px-8 bg-gray-100">
        <h2 className="text-2xl font-bold mb-5"> Course Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {
            courseCategories.map((category) => (
              <Button onClick={() => handleCategoryNavigation(category.id)} key={category.id} className="justify-start" variant="outline">
                <span >{category.label}</span>
              </Button>
            ))
          }
        </div>
      </section>
      <section className="py-12 px-4 lg:px-8">
        <h2 className="text-2xl font-bold mb-5"> Featured Courses</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {
            studentViewCoursesList && studentViewCoursesList.length > 0 ? (
              studentViewCoursesList.map((course) => (
                <div onClick={() => handleCourseNavigation(course._id)} key={course._id} className="border rounded-lg p-4 overflow-hidden shadow cursor-pointer">
                  <img src={course?.image} alt={course.title} width={300} height={150} className="w-full h-48 object-cover " />
                  <div className="p-4">
                    <h3 className="font-bold mb-2">{course.title}</h3>
                    <p className="text-sm text-gray-700">{course.instructorName}</p>
                    <p className="text-[16px] font-bold text-gray-700">${course.pricing}</p>
                  </div>
                </div>
              ))
            ) : (
              <p>No courses found</p>
            )
          }
        </div>
      </section>
    </div>
  );
}

export default StudentHomePage;