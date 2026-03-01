import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EditIcon, Plus, TrashIcon } from "lucide-react";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { InstructorContext } from "@/context/instructor-context";
import { courseCurriculumInitialFormData, initialCourseLandingFormData } from "@/config";

function InstructorCourses({ listOfCourses }) {
    const {  setCurrentEditedCourseId, setCourseLandingFormData, setCourseCurriculumFormData } = useContext(InstructorContext);

    const navigate = useNavigate();
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-3xl font-extrabold">All Courses</CardTitle>
                <Button className="p-6" onClick={() => {
                    setCurrentEditedCourseId(null);
                    setCourseLandingFormData(initialCourseLandingFormData);
                    setCourseCurriculumFormData(courseCurriculumInitialFormData);
                    navigate("/instructor/add-new-course")
                }}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create New Course
                </Button>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto ">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">Course</TableHead>
                                <TableHead>Student</TableHead>
                                <TableHead>Revenue</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {
                                listOfCourses && listOfCourses.length > 0 ?
                                    listOfCourses.map((course) => (
                                        <TableRow key={course?._id}>
                                            <TableCell className="font-medium">{course?.title}</TableCell>
                                            <TableCell>{course?.students?.length}</TableCell>
                                            <TableCell>${ course?.students?.length * course?.pricing}</TableCell>
                                            <TableCell className="text-right">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => {

                                                        navigate(`/instructor/edit-course/${course?._id}`);
                                                    }}
                                                >
                                                    <EditIcon className="h-6 w-6" />
                                                </Button>
                                                <Button variant="ghost" size="sm"><TrashIcon className="h-6 w-6" /></Button>
                                            </TableCell>
                                        </TableRow>
                                    )) : null
                            }
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}

export default InstructorCourses;