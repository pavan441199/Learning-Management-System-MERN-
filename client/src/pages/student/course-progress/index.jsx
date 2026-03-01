import { Button } from "@/components/ui/button";
import { AuthContext } from "@/context/auth-context";
import { StudentContext } from "@/context/student-context";
import { getCurrentCourseProgressService, resetCurrentCourseProgressService } from "@/services";
import { Check, ChevronsLeftIcon, ChevronsRightIcon, Play } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import ReactConfetti from "react-confetti";
import VideoPlayer from "@/components/vedio-player";
import { ScrollArea } from "@/components/ui/scroll-area";
import { markCurrentLectureAsViewedService } from "@/services";


function StudentViewCourseProgressPage() {
    const navigate = useNavigate();
    const { auth } = useContext(AuthContext);
    const { studentCurrentCourseProgress, setStudentCurrentCourseProgress } = useContext(StudentContext);
    const { id } = useParams();
    const [lockCourse, setLockCourse] = useState(false);
    const [currentLecture, setCurrentLecture] = useState(null);
    const [showCourseCompleteDailog, setShowCourseCompleteDailog] = useState(false);
    const [showConfetii, setShowConfetii] = useState(false);
    const [isSideBarOpen, setIsSideBarOpen] = useState(true)

    async function fetchCurrentCourseProgress() {
        const response = await getCurrentCourseProgressService(auth?.user?._id, id);
        console.log(response, "response")
        if (response?.success?.isPurchased) {
            setLockCourse(true);
        } else {
            setStudentCurrentCourseProgress({
                courseDetails: response?.data?.courseDetails,
                progress: response?.data?.progress,

            })
            if (response?.data?.completed) {
                setCurrentLecture(response?.data?.courseDetails?.curriculum[0]);
                setShowCourseCompleteDailog(true);
                setShowConfetii(true);

                return;
            }
            if (response?.data?.progress?.length === 0) {
                setCurrentLecture(response?.data?.courseDetails?.curriculum[0]);
                return;
            } else {
                console.log("logging here");
                const lastIndexOfViewedAsTrue = response?.data?.progress.reduceRight(
                    (acc, obj, index) => {
                        return acc === -1 && obj.viewed ? index : acc;
                    },
                    -1
                );

                setCurrentLecture(
                    response?.data?.courseDetails?.curriculum[
                    lastIndexOfViewedAsTrue + 1
                    ]
                );
            }
        }

    }


    async function handleRewatchCourse() {
        const response = await resetCurrentCourseProgressService(
            auth?.user?._id,
            studentCurrentCourseProgress?.courseDetails?._id
        );

        if (response?.success) {
            setCurrentLecture(null);
            setShowConfetii(false);
            setShowCourseCompleteDailog(false);
            fetchCurrentCourseProgress();
        }
    }

    async function updateCourseProgress() {
        const response = await markCurrentLectureAsViewedService(auth?.user?._id, studentCurrentCourseProgress?.courseDetails?._id, currentLecture?._id);
        console.log(response, "response")
        if (response?.success) {
            fetchCurrentCourseProgress();
        }
    }
    console.log(currentLecture, "cuuu")


    useEffect(() => {
        fetchCurrentCourseProgress();
    }, [id])

    useEffect(() => {
        if (currentLecture?.progressValue === 1) {
            updateCourseProgress();
        }
    }, [currentLecture])

    useEffect(() => {
        if (showConfetii) {
            setTimeout(() => {
                setShowConfetii(false);
            }, 5000);
        }
    }, [showConfetii])
    return (
        <div className="flex flex-col h-screen bg-[#1c1d1f] text-white">
            {
                showConfetii && <ReactConfetti />
            }
            <div className="flex items-center justify-between p-4 bg-[#1c1d1f] border-b border-gray-700">
                <div className="flex items-center space-x-4">
                    <Button onClick={() => navigate("/courses")}
                        className="bg-white text-black hover:bg-white/80"
                        size="sm">
                        <ChevronsLeftIcon className="h-4 w-4 mr-2" />
                        Back To My Courses Page
                    </Button>
                    <h1 className="text-lg font-bold hidden md:block">
                        {
                            studentCurrentCourseProgress?.courseDetails?.title
                        }
                    </h1>
                </div>
                <Button onClick={() => setIsSideBarOpen(!isSideBarOpen)}>
                    {
                        isSideBarOpen ?
                            <ChevronsRightIcon className="h-4 w-4" /> : <ChevronsLeftIcon className="h-4 w-4" />
                    }
                </Button>
            </div>
            <div className="flex flex-1 overflow-hidden">
                <div
                    className={`flex-1 ${isSideBarOpen ? "mr-[400px]" : ""
                        } transition-all duration-300`}
                >
                    <VideoPlayer
                        width="100%"
                        height="500px"
                        url={currentLecture?.videoUrl}
                        onProgressUpdate={setCurrentLecture}
                        progressData={currentLecture}
                    />
                    <div className="p-6 bg-[#1c1d1f]">
                        <h2 className="text-2xl font-bold mb-2">{currentLecture?.title}</h2>
                    </div>
                </div>
                <div
                    className={`fixed top-[64px] right-0 bottom-0 w-[400px] bg-[#1c1d1f] border-l border-gray-700 transition-all duration-300 ${isSideBarOpen ? "translate-x-0" : "translate-x-full"
                        }`}
                >
                    <Tabs defaultValue="content" className="h-full flex flex-col">
                        <TabsList className="grid bg-[#1c1d1f] w-full grid-cols-2 p-0 h-14">
                            <TabsTrigger
                                value="content"
                                className=" text-black rounded-none h-full"
                            >
                                Course Content
                            </TabsTrigger>
                            <TabsTrigger
                                value="overview"
                                className=" text-black rounded-none h-full"
                            >
                                Overview
                            </TabsTrigger>
                        </TabsList>
                        <TabsContent value="content">
                            <ScrollArea className="h-full">
                                <div className="p-4 space-y-4">
                                    {studentCurrentCourseProgress?.courseDetails?.curriculum.map(
                                        (item) => (
                                            <div
                                                className="flex items-center space-x-2 text-sm text-white font-bold cursor-pointer"
                                                key={item._id}
                                            >
                                                {studentCurrentCourseProgress?.progress?.find(
                                                    (progressItem) => progressItem.lectureId === item._id
                                                )?.viewed ? (
                                                    <Check className="h-4 w-4 text-green-500" />
                                                ) : (
                                                    <Play className="h-4 w-4 " />
                                                )}
                                                <span>{item?.title}</span>
                                            </div>
                                        )
                                    )}
                                </div>
                            </ScrollArea>
                        </TabsContent>
                        <TabsContent value="overview" className="flex-1 overflow-hidden">
                            <ScrollArea className="h-full">
                                <div className="p-4">
                                    <h2 className="text-xl font-bold mb-4">About this course</h2>
                                    <p className="text-gray-400">
                                        {studentCurrentCourseProgress?.courseDetails?.description}
                                    </p>
                                </div>
                            </ScrollArea>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
            <Dialog open={lockCourse}>
                <DialogContent showOverlay={false} className="sm:w-[425px]">
                    <DialogHeader>
                        <DialogTitle>You can't view this page</DialogTitle>
                        <DialogDescription>
                            Please purchase this course to get access
                        </DialogDescription>
                    </DialogHeader>
                </DialogContent>
            </Dialog>
            <Dialog open={showCourseCompleteDailog}>
                <DialogContent showOverlay={false} className="sm:w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Congratulations!</DialogTitle>
                        <DialogDescription className="flex flex-col gap-3">
                            <Label>You have completed the course</Label>
                            <div className="flex flex-row gap-3">
                                <Button onClick={() => navigate("/student-courses")}>
                                    My Courses Page
                                </Button>
                                <Button onClick={handleRewatchCourse} >Rewatch Course</Button>
                            </div>
                        </DialogDescription>
                    </DialogHeader>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default StudentViewCourseProgressPage;