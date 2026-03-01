

import { createContext, useState } from "react";
import { initialSignInFormData, initialSignUpFormData } from "../../config";
import { checkAuthService, loginService, registerService } from "../../services";
import { useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";


export const AuthContext = createContext(null);

export default function AuthContextProvider({ children }) {

    const [signInFormData, setSignInFormData] = useState(initialSignInFormData);
    const [signUpFormData, setSignUpFormData] = useState(initialSignUpFormData);
    const [auth, setAuth] = useState({
        authenticated: false,
        user: null
    });
    const [loading, setLoading] = useState(true);


    async function handleRegisterUser(event) {
        event.preventDefault();
        const data = await registerService(signUpFormData);
    }
    async function handleLoginUser(event) {
        event.preventDefault();
        try {
            const data = await loginService(signInFormData);
            if (data.success) {
                sessionStorage.setItem("accessToken", JSON.stringify(data.data.accessToken));
                setAuth({
                    authenticated: true,
                    user: data.data.user
                })
            } else {
                setAuth({
                    authenticated: false,
                    user: null
                })
            }
        } catch (error) {
            console.log(error);
            setAuth({
                authenticated: false,
                user: null
            })
        }
    }
    async function handleCheckAuthUser() {
        try {
            const data = await checkAuthService();
            if (data.success) {
                setAuth({
                    authenticated: true,
                    user: data.data.user
                })
                setLoading(false);
            } else {
                setAuth({
                    authenticated: false,
                    user: null
                })
                setLoading(false);
            }
        } catch (error) {
            console.log(error);
            if (!error?.response?.data?.success) {
                setAuth({
                    authenticated: false,
                    user: null
                })
                setLoading(false);
            }
        }
    }

    function resetCredentials() {
        setAuth({
            authenticated: false,
            user: null
        })
    }

    useEffect(() => {
        handleCheckAuthUser();
    }, []);


    return (
        <AuthContext.Provider value={{
            signInFormData,
            setSignInFormData,
            signUpFormData,
            setSignUpFormData,
            handleRegisterUser,
            handleLoginUser,
            handleCheckAuthUser,
            resetCredentials,
            auth,

        }}>
            {loading ? <Skeleton /> : children}
        </AuthContext.Provider>
    );
}