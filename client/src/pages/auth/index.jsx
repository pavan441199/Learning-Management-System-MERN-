

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { GraduationCap } from "lucide-react";
import { useState } from "react";
import { signUpFormControls, signInFormControls } from "@/config";
import CommonForm from "@/components/common-form";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useContext } from "react";
import { AuthContext } from "@/context/auth-context";
function AuthPage() {

    const { signInFormData, setSignInFormData, signUpFormData, setSignUpFormData ,handleRegisterUser,handleLoginUser,handleCheckAuthUser } = useContext(AuthContext);
    const [isActiveTab, setIsActiveTab] = useState("signin")

    function handleTabChange(value) {
        setIsActiveTab(value)
    }
    function checkIfSiginInFormIsValid(){
               return signInFormData && signInFormData.userEmail !== "" && signInFormData.password !== ""
    }
    function checkIfSignUpFormIsValid(){
        return signUpFormData && signUpFormData.userName !== "" && signUpFormData.userEmail !== "" && signUpFormData.password !== ""
    }
    return (
        <div className=" flex flex-col min-h-screen">
            <header className="flex items-center px-4 lg:px-6 h-14 border-b">
                <Link to="/" className="flex items-center justify-center">
                    <GraduationCap className="w-8 h-8 mr-4" />
                    <span className="text-xl font-extrabold">LMS LEARN</span>
                </Link>
            </header>
            <div className="flex items-center justify-center min-h-screen bg-background ">
                <Tabs
                    value={isActiveTab}
                    defaultValue="signin"
                    onValueChange={handleTabChange}
                    className="w-full max-w-md"
                >
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="signin">Sign In</TabsTrigger>
                        <TabsTrigger value="signup">Sign Up</TabsTrigger>
                    </TabsList>
                    <TabsContent value="signin" className="mt-4">
                        <Card>
                            <CardHeader className="px-6 space-y-2">
                                <CardTitle>Sign In To Your Account</CardTitle>
                                <CardDescription>Enter your email and password to sign in to your account</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <CommonForm
                                    formControls={signInFormControls}
                                    buttonText={"Sign In"}
                                    formData={signInFormData}
                                    setFormData={setSignInFormData}
                                    isButtonDisabled={!checkIfSiginInFormIsValid()}
                                    handleSubmit={handleLoginUser}
                                />
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="signup" className="mt-4 ">
                        <Card>
                            <CardHeader className="px-6 space-y-2">
                                <CardTitle>Sign Up To New Account</CardTitle>
                                <CardDescription>Enter The Details Below To Create A New Account</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <CommonForm
                                    formControls={signUpFormControls}
                                    buttonText={"Sign Up"}
                                    formData={signUpFormData}
                                    setFormData={setSignUpFormData}
                                    isButtonDisabled={!checkIfSignUpFormIsValid()}
                                    handleSubmit={handleRegisterUser}
                                    
                                />
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}

export default AuthPage;
