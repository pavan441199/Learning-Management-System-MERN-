import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useContext } from "react";
import { InstructorContext } from "@/context/instructor-context";
import { uploadMediaService } from "@/services";
import MediaProgressbar from "@/components/media-progress-bar";


function CourseSettingPage() {

    const { courseLandingFormData, setCourseLandingFormData, mediaUploadProgress, setMediaUploadProgress, mediaUploadProgressPercentage, setMediaUploadProgressPercentage } = useContext(InstructorContext)
    async function handleImageUploadChange(event) {
        const selectedImage = event.target.files[0];
        if (selectedImage) {
            const imageFormData = new FormData();
            imageFormData.append("file", selectedImage);
            setMediaUploadProgress(true);
            try {
                const response = await uploadMediaService(imageFormData, setMediaUploadProgressPercentage);
                console.log(response);
                if (response?.success) {
                    setCourseLandingFormData({
                        ...courseLandingFormData,
                        image: response?.data?.url,
                        public_id: response?.data?.public_id
                    })
                    setMediaUploadProgress(false);

                }
            } catch (error) {
                console.log(error);
            }
        }
    }
    return (
        <Card>
            <CardHeader>
                <div className="p-6">
                    {
                        mediaUploadProgress ?
                            <MediaProgressbar
                                isMediaUploading={mediaUploadProgress}
                                progress={mediaUploadProgressPercentage}
                            />
                            : null
                    }
                </div>
                <CardTitle>
                    Course Settings
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col gap-6">
                    <Label>Upload Course Image</Label>
                    {
                        courseLandingFormData?.image ?
                            <img src={courseLandingFormData?.image} alt="course-image" />
                            :
                            <Input
                                onChange={handleImageUploadChange}
                                type="file"
                                accept="image/*"
                            />
                    }
                </div>
            </CardContent>
        </Card>
    );
}

export default CourseSettingPage;