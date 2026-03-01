import { BarChart, Book, LogOut } from "lucide-react";
import InstructorDashboard from "../../components/instructor-view/dashboard";
import InstructorCourses from "@/components/instructor-view/courses";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { useContext, useState } from "react";
import { AuthContext } from "@/context/auth-context";
import { InstructorContext } from "@/context/instructor-context";
import { fetchInstructorCourseListService } from "@/services";
import { useEffect } from "react";

function InstructorDashboardPage() {
    const { instructorCourseList, setInstructorCourseList } = useContext(InstructorContext);

    async function fetchAllCourses() {
        const response = await fetchInstructorCourseListService();
        if (response?.success) setInstructorCourseList(response?.data);
    }
    useEffect(() => {
        fetchAllCourses();
    }, []);

    const [activeTab, setActiveTab] = useState("dashboard");
    const { resetCredentials } = useContext(AuthContext)
    const menuItems = [
        {
            icon: BarChart,
            label: "Dashboard",
            value: "dashboard",
            component: <InstructorDashboard listOfCourses={instructorCourseList} />
        },
        {
            icon: Book,
            label: "Courses",
            value: "courses",
            component: <InstructorCourses listOfCourses={instructorCourseList} />
        },
        {
            icon: LogOut,
            label: "Logout",
            value: "logout",
            component: null
        }
    ]
    function handleLogout() {
        resetCredentials();
        sessionStorage.clear();

    }

    return (
        <div className="flex h-full min-h-screen bg-gray-100">
            <aside className="w-64 bg-white shadow-md hidden md:block">
                <div className="p-4">
                    <h2 className="text-2xl font-bold mb-4">Instructor Dashboard</h2>
                    <nav>
                        {
                            menuItems.map((item) =>
                                <Button key={item?.value}
                                    className="w-full justify-start mb-2"
                                    variant={activeTab === item?.value ? "secondary" : "ghost"}
                                    onClick={item.value === "logout" ? handleLogout : () => setActiveTab(item?.value)}
                                >
                                    <item.icon className="w-4 h-4 mr-2" />
                                    {item?.label}
                                </Button>
                            )
                        }
                    </nav>
                </div>
            </aside>
            <menu className="flex-1 p-8 overflow-y-auto">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
                    <Tabs value={activeTab} onValueChange={setActiveTab}>
                        {
                            menuItems.map((item) => (
                                <TabsContent key={item.value} value={item.value}>
                                    {item.component !== null ? item.component : null}
                                </TabsContent>
                            ))
                        }

                    </Tabs>
                </div>
            </menu>
        </div>
    );
}

export default InstructorDashboardPage;