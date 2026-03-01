import { useContext, useRef } from "react";
import { InstructorContext } from "@/context/instructor-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { courseCurriculumInitialFormData } from "@/config";
import { deleteMediaService, uploadMediaService, bulkUploadMediaService } from "@/services";
import MediaProgressbar from "@/components/media-progress-bar";
import VideoPlayer from "@/components/vedio-player";
import { UploadIcon } from "lucide-react";


function CourseCurriculum() {
  const { courseCurriculumFormData, setCourseCurriculumFormData } =
    useContext(InstructorContext);
  const { mediaUploadProgress, setMediaUploadProgress } =
    useContext(InstructorContext);
  const { mediaUploadProgressPercentage, setMediaUploadProgressPercentage } =
    useContext(InstructorContext);
  const bulkUploadInputRef = useRef(null);


  function handleNewLecture() {
    setCourseCurriculumFormData([
      ...courseCurriculumFormData,
      {
        ...courseCurriculumInitialFormData[0],
      },
    ]);
  }

  function handleTitleChange(event, currentIndex) {
    let cpycourseCurriculumFormData = [...courseCurriculumFormData];
    cpycourseCurriculumFormData[currentIndex] = {
      ...cpycourseCurriculumFormData[currentIndex],
      title: event.target.value,
    };
    setCourseCurriculumFormData(cpycourseCurriculumFormData);
  }

  function handleFreePreviewChange(checked, currentIndex) {
    let cpycourseCurriculumFormData = [...courseCurriculumFormData];
    cpycourseCurriculumFormData[currentIndex] = {
      ...cpycourseCurriculumFormData[currentIndex],
      isFreePreview: checked,
    };
    setCourseCurriculumFormData(cpycourseCurriculumFormData);
  }

  async function handleSingleLectureUpload(event, currentIndex) {
    const selectedFile = event.target.files[0];

    if (selectedFile) {
      const videoFormData = new FormData();
      videoFormData.append("file", selectedFile);

      try {
        setMediaUploadProgress(true);
        const response = await uploadMediaService(
          videoFormData,
          setMediaUploadProgressPercentage
        );
        if (response.success) {
          let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
          cpyCourseCurriculumFormData[currentIndex] = {
            ...cpyCourseCurriculumFormData[currentIndex],
            videoUrl: response?.data?.url,
            public_id: response?.data?.public_id,
          };
          setCourseCurriculumFormData(cpyCourseCurriculumFormData);
          setMediaUploadProgress(false);
        }
      } catch (error) {
        console.log(error);
      }
    }
  }

  function isCourseCurriculumFormDataValid() {
    return courseCurriculumFormData.every((item) => {
      return (
        item &&
        typeof item === "object" &&
        item.title.trim() !== "" &&
        item.videoUrl.trim() !== ""
      );
    });
  }

  function areAllCourseCurriculumFormDataObjectsEmpty(arr) {
    return arr.every((obj) => {
      return Object.entries(obj).every(([key, value]) => {
        if (typeof value === "boolean") {
          return true;
        }
        return value === "";
      });
    });
  }

  async function handleReplaceVideo(currentIndex) {
    let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
    const getCurrentVideoPublicId =
      cpyCourseCurriculumFormData[currentIndex].public_id;

    const deleteCurrentMediaResponse = await mediaDeleteService(
      getCurrentVideoPublicId
    );

    if (deleteCurrentMediaResponse?.success) {
      cpyCourseCurriculumFormData[currentIndex] = {
        ...cpyCourseCurriculumFormData[currentIndex],
        videoUrl: "",
        public_id: "",
      };

      setCourseCurriculumFormData(cpyCourseCurriculumFormData);
    }
  }


  function handleOpenBulkUploadDialog() {
    bulkUploadInputRef.current.click();
  }

  async function handleMediaBulkUpload(event) {
    const selectedFiles = Array.from(event.target.files);
    const bulkFormData = new FormData();

    selectedFiles.forEach((fileItem) => bulkFormData.append("files", fileItem));

    try {
      setMediaUploadProgress(true);
      const response = await bulkUploadMediaService(
        bulkFormData,
        setMediaUploadProgressPercentage,
      );

      console.log(response, "bulk");
      if (response?.success) {
        let cpyCourseCurriculumFormdata =
          areAllCourseCurriculumFormDataObjectsEmpty(courseCurriculumFormData)
            ? []
            : [...courseCurriculumFormData];

        cpyCourseCurriculumFormdata = [
          ...cpyCourseCurriculumFormdata,
          ...response?.data.map((item, index) => ({
            videoUrl: item?.url,
            public_id: item?.public_id,
            title: `Lecture ${cpyCourseCurriculumFormdata.length + (index + 1)
              }`,
            isFreePreview: false,
          })),
        ];
        setCourseCurriculumFormData(cpyCourseCurriculumFormdata);
        setMediaUploadProgress(false);
      }
    } catch (e) {
      console.log(e);
    }
  }

  async function handleDeleteLecture(currentIndex) {
    let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
    const getCurrentSelectedVideoPublicId =
      cpyCourseCurriculumFormData[currentIndex].public_id;

    const response = await deleteMediaService(getCurrentSelectedVideoPublicId);

    if (response?.success) {
      cpyCourseCurriculumFormData = cpyCourseCurriculumFormData.filter(
        (_, index) => index !== currentIndex
      );

      setCourseCurriculumFormData(cpyCourseCurriculumFormData);
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Create Course Curriculum</CardTitle>
        <div>
          <Input
            type="file"
            accept="video/*"
            ref={bulkUploadInputRef}
            multiple
            className="hidden"
            id="bulk-media-input"
            onChange={handleMediaBulkUpload}
          />
          <Button
            as="label"
            htmlFor="bulk-media-input"
            variant="outline"
            className="cursor-pointer"
            onClick={handleOpenBulkUploadDialog}
          >
            <UploadIcon className="w-4 h-4 mr-2" />
            Bulk Upload
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Button
          onClick={handleNewLecture}
          disabled={!isCourseCurriculumFormDataValid()}
        >
          Add Lecture
        </Button>
        {mediaUploadProgress ? (
          <MediaProgressbar
            isMediaUploading={mediaUploadProgress}
            progress={mediaUploadProgressPercentage}
          />
        ) : null}
        <div className="mt-4 space-y-4">
          {Array.isArray(courseCurriculumFormData) &&
            courseCurriculumFormData.length > 0
            ? courseCurriculumFormData.map((curriculumItem, index) => (
              <div key={index} className="border p-5 rounded-md">
                <div className="flex gap-5 items-center">
                  <h3 className="font-semibold"> Lecture {index + 1}</h3>
                  <Input
                    name="title"
                    placeholder="Lecture Title"
                    className="max-w-96"
                    onChange={(event) => handleTitleChange(event, index)}
                    value={courseCurriculumFormData[index]?.title}
                  />

                  <div className="flex items-center space-x-2">
                    <Switch
                      onCheckedChange={(checked) =>
                        handleFreePreviewChange(checked, index)
                      }
                      checked={courseCurriculumFormData[index]?.isFreePreview}
                      id={`free-preview-${index + 1}`}
                    />
                    <Label htmlFor={`free-preview-${index + 1}`}>
                      Free Preview
                    </Label>
                  </div>
                </div>
                <div className="mt-6">
                  {courseCurriculumFormData[index]?.videoUrl ? (
                    <div className="flex gap-4">
                      <VideoPlayer
                        url={courseCurriculumFormData[index]?.videoUrl}
                        width="450px"
                        height="200px"
                      />
                      <Button className="bg-red-500" onClick={() => handleDeleteLecture(index)}>Delete</Button>
                      <Button onClick={() => handleReplaceVideo(index)}>
                        Replace
                      </Button>
                    </div>
                  ) : (
                    <Input
                      onChange={(event) =>
                        handleSingleLectureUpload(event, index)
                      }
                      type="file"
                      accept="video/*"
                    />
                  )}
                </div>
              </div>
            ))
            : null}
        </div>
      </CardContent>
    </Card>
  );
}

export default CourseCurriculum;
