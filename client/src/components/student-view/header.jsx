import { GraduationCapIcon, TvMinimalPlayIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { useContext } from "react";
import { AuthContext } from "@/context/auth-context";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

function StudentViewCommonHeader() {
     const { resetCredentials } = useContext(AuthContext)
     const navigate = useNavigate();
     const location = useLocation();
     function handleLogout() {
        resetCredentials();
        sessionStorage.clear();
     }
    return (
        <header className="flex items-center justify-between p-4 border relative">
            <div className="flex items-center space-x-2">
                <Link to="/home" className="flex items-center hover:text-black">
                    <GraduationCapIcon className="h-8 w-8 mr-4 hover:text-black" />
                    <span className="text-xl font-extrabold md:text-xl text-[14px]">LMS LEARNING PLATFORM</span>
                </Link>
                <div className="flex items-center space-x-1">
                    <Button variant="ghost" onClick={() => location.pathname.includes("/courses") ? null : navigate("/courses")} className="text-[14px] md:text-[16px] font-medium">
                        Explore Courses 
                    </Button>
                </div>
            </div>
            <div className="flex items-center space-x-4">
                <div className="flex gap-4 items-center">
                    <div className="flex items-center gap-3">
                        <span onClick={() => navigate("/student-courses")} className="text-xl cursor-pointer font-extrabold md:text-xl text-[14px]">
                            My Courses
                        </span>
                        <TvMinimalPlayIcon className="w-8 h-8 cursor-pointer"/>
                    </div>
                    <Button onClick={handleLogout} className="text-[14px] md:text-[16px] font-medium">
                        sign out
                    </Button>
                </div>
            </div>
        </header>
    )
}

export default StudentViewCommonHeader;