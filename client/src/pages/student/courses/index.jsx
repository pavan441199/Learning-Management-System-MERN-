import { DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuTrigger, DropdownMenuRadioItem } from "@/components/ui/dropdown-menu";
import { ArrowUpDownIcon } from "lucide-react";
import { DropdownMenu } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { filterOptions, sortOptions } from "@/config";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useContext, useEffect } from "react";
import { StudentContext } from "@/context/student-context";
import { checkCoursePurchasedService, fetchAllStudentViewCourseListService } from "@/services";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { AuthContext } from "@/context/auth-context";

 function createSearchParamsHelper(filterParams){
    const queryParams = [];
    for(const[key,value] of Object.entries(filterParams)){
        if(Array.isArray(value)&&value.length >0){
            const paramValue =value.join(",")
            queryParams.push(`${key}=${encodeURIComponent(paramValue)}`)
        }
    }
    return queryParams.join("&")
 }

function StudentViewCoursesPage() {

    const navigate = useNavigate();
    const [sort, setSort] = useState("price-low-to-high");
    const [filters, setFilters] = useState({})
    const [searchParams, setSearchParams] = useSearchParams();
    const { studentViewCoursesList, setStudentViewCoursesList ,setLoadingState,loadingState} = useContext(StudentContext);
    const {auth} = useContext(AuthContext)
    async function handleFilterOnChange(getSectionId, getCurrentOption) {

        let cpyFilters = { ...filters }
        const indexOfCurrentSection = Object.keys(cpyFilters).indexOf(getSectionId);
        console.log(indexOfCurrentSection, getSectionId, getCurrentOption)

        if (indexOfCurrentSection === -1) {
            cpyFilters = { ...cpyFilters, [getSectionId]: [getCurrentOption.id] }
            console.log(cpyFilters)
        } else {
            const indexOfCurrentOption = cpyFilters[getSectionId].indexOf(getCurrentOption.id)
            if (indexOfCurrentOption === -1) {
                cpyFilters[getSectionId].push(getCurrentOption.id)
            } else {
                cpyFilters[getSectionId].splice(indexOfCurrentOption, 1)
            }
        }
        setFilters(cpyFilters);
        sessionStorage.setItem("filters", JSON.stringify(cpyFilters));
    }

    async function fetchAllStudentViewCourses(filters,sort) {
        const query = new URLSearchParams({
              ...filters,
              sortBy : sort
        })
        
        const response = await fetchAllStudentViewCourseListService(query)
        if (response.success) {
            setStudentViewCoursesList(response.data)
            setLoadingState(false)
        }
    }

    async function handleCourseNavigation(courseId) {
       const response = await checkCoursePurchasedService(courseId,auth?.user?._id)
       if(response?.success){
        if(response?.data){
            navigate(`/course-progress/${courseId}`)
        }else{
            navigate(`/courses/details/${courseId}`)
        }
       }
    }

    useEffect(() => {
        if(filters !== null && sort !== null)
        fetchAllStudentViewCourses(filters,sort)
    }, [filters,sort])
       
    useEffect(() => {
        setSort("price-low-to-high")
        setFilters(JSON.parse(sessionStorage.getItem("filters"))||{})
    }, [])

    useEffect(()=>{
       return () => {
        sessionStorage.removeItem("filters")
       }
    },[])

    useEffect(() => {
        const buildQueryStringForFilters = createSearchParamsHelper(filters)
        setSearchParams(new URLSearchParams(buildQueryStringForFilters))
    }, [filters])

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4">All Courses</h1>
            <div className="flex flex-col md:flex-row gap-4">
                <aside className="w-full md:w-64 space-y-4 sticky top-4 self-start h-fit">
                    <div >
                        {
                            Object.keys(filterOptions).map((keyItem) => (
                                <div key={keyItem} className="p-4 border-b">
                                    <h3 className="mb-3 font-semibold">{keyItem.toUpperCase()}</h3>
                                    <div className="grid gap-2 mt-2">
                                        {
                                            filterOptions[keyItem].map((option) => (
                                                <Label key={option.id} className="flex font-medium items-center gap-3 cursor-pointer">
                                                    <Checkbox
                                                        id={option.id}
                                                        checked={filters &&
                                                            Object.keys(filters).length > 0 &&
                                                            filters[keyItem] &&
                                                            filters[keyItem].indexOf(option.id) > -1}
                                                        onCheckedChange={() => handleFilterOnChange(keyItem, option)}
                                                    />
                                                    {option.label}
                                                </Label>
                                            ))
                                        }
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </aside>
                <main className="flex-1">
                    <div className="flex justify-end items-center gap-4 mb-4">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="text-[14px] md:text-[16px] font-medium">
                                    <ArrowUpDownIcon className="mr-2 h-4 w-4" />
                                    <span className="text-[16px] font-medium">Sort By </span>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-[200px]">
                                <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
                                    {
                                        sortOptions.map((option) => (
                                            <DropdownMenuRadioItem key={option.id} value={option.id}>
                                                {option.label}
                                            </DropdownMenuRadioItem>
                                        ))
                                    }
                                </DropdownMenuRadioGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        <span className="text-[16px] font-sm text-gray-700">{studentViewCoursesList.length} Results</span>
                    </div>
                    <div className="space-y-4">
                        {loadingState && <Skeleton/>}
                        {
                            studentViewCoursesList && studentViewCoursesList.length > 0 ? (
                                studentViewCoursesList.map((course) => (
                                    <Card className="cursor-pointer" onClick={()=>handleCourseNavigation(course._id)} key={course._id}>
                                        <CardContent className="flex gap-4 p-4 ">
                                            <div className="w-48 h-32 flex-shrink-0">
                                                <img src={course?.image} className="w-full h-full object-cover " />
                                            </div>
                                            <div className="flex-1">
                                                <CardTitle className="text-xl mb-2">{course.title}</CardTitle>
                                                <p className="text-sm text-gray-700"> Created by <span className="font-bold">{course.instructorName}</span></p>
                                                <p className="text-[5] text-gray-600 mb-2 mt-1">{`${course.curriculum.length} ${course.curriculum.length <= 1 ? "lesson" : "lessons"} - ${course.level.toUpperCase()} Level`}</p>
                                                <p className="text-[16px] font-bold ">${course.pricing}</p>
                                            </div>

                                        </CardContent>
                                    </Card>
                                ))
                            ) : (
                                 loadingState ? <Skeleton/> :
                                <h2 className="font-extrabold text-4xl">No courses found</h2>
                            )
                        }
                    </div>
                </main>
            </div>
        </div>
    );
}

export default StudentViewCoursesPage;