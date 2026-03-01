import { Routes, Route } from "react-router-dom";
import AuthPage from "./pages/auth";
import { AuthContext } from "./context/auth-context";
import { useContext } from "react";
import RouteGuard from "./components/route-gaurd";
import InstructorDashboardPage from "./pages/instructor";
import StudentViewCommonLayout from "./components/student-view/common-layout";
import StudentHomePage from "./pages/student";
import NotFoundPage from "./pages/not-found";
import AddNewCoursePage from "./pages/instructor/add-new-course-page";
import StudentViewCoursesPage from "./pages/student/courses";
import StudentViewCourseDetailsPage from "./pages/student/course-details"
import PaymentReturnPage from "./pages/student/payment-return"
import StudentCoursesPage from "./pages/student/student-courses"
import StudentViewCourseProgressPage from "./pages/student/course-progress"

function App() {

  const { auth } = useContext(AuthContext);

  return (
    <Routes>
      <Route
        path="/auth"
        element={
          <RouteGuard
            authenticated={auth?.authenticated}
            user={auth?.user}
            element={<AuthPage />}
          />
        }
      />
      <Route
        path="/instructor"
        element={
          <RouteGuard
            authenticated={auth?.authenticated}
            user={auth?.user}
            element={<InstructorDashboardPage />}
          />
        }
      />
      <Route
        path="/instructor/add-new-course"
        element={
          <RouteGuard
            authenticated={auth?.authenticated}
            user={auth?.user}
            element={<AddNewCoursePage />}
          />
        }
      />
      <Route
        path="/instructor/edit-course/:courseId"
        element={
          <RouteGuard
            authenticated={auth?.authenticated}
            user={auth?.user}
            element={<AddNewCoursePage />}
          />
        }
      />
      <Route
        path="/"
        element={
          <RouteGuard
            authenticated={auth?.authenticated}
            user={auth?.user}
            element={<StudentViewCommonLayout />}
          />
        }
      >
        <Route path="" element={<StudentHomePage />} />
        <Route path="home" element={<StudentHomePage />} />
        <Route path="courses" element={<StudentViewCoursesPage />} />
        <Route path="courses/details/:id" element={<StudentViewCourseDetailsPage />} />
        <Route path="payment-return" element={<PaymentReturnPage />} />
        <Route path="student-courses" element={<StudentCoursesPage />} />
        <Route path="course-progress/:id" element={<StudentViewCourseProgressPage />} />

      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes >
  );
}

export default App;
