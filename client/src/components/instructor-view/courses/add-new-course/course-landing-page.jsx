import FormControls from "@/components/common-form/form-controls";
import { courseLandingPageFormControls } from "@/config";
import { Card, CardHeader, CardTitle , CardContent} from "@/components/ui/card";
import { useContext } from "react";
import { InstructorContext } from "@/context/instructor-context";

function CourseLandingPage() {

    const {courseLandingFormData, setCourseLandingFormData} = useContext(InstructorContext)
    return (
        <Card>
             <CardHeader>
                <CardTitle>
                    Course Landing Page
                </CardTitle>
             </CardHeader>
             <CardContent>
                <FormControls
                 formControls={courseLandingPageFormControls}
                 formData={courseLandingFormData}
                 setFormData={setCourseLandingFormData}
                />
             </CardContent>
        </Card>
    );
}

export default CourseLandingPage;