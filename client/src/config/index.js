

export const signUpFormControls = [
    {
        name: "userName",
        label: "User Name",
        type: "text",
        placeholder: "Enter your name",
        componentType: "input",
    },
    {
        name: "userEmail",
        label: "User Email",
        type: "email",
        placeholder: "Enter your email",
        componentType: "input",
    },
    {
        name: "password",
        label: "Password",
        type: "password",
        placeholder: "Enter your password",
        componentType: "input",
    },
]



export const signInFormControls = [
    {
        name: "userEmail",
        label: "User Email",
        type: "email",
        placeholder: "Enter your email",
        componentType: "input",
    },
    {
        name: "password",
        label: "Password",
        type: "password",
        placeholder: "Enter your password",
        componentType: "input",
    },
]


export const initialSignUpFormData = {
    userName: "",
    userEmail: "",
    password: "",
}

export const initialSignInFormData = {
    userEmail: "",
    password: "",
}

export const languageOptions = [
    { id: "english", label: "English" },
    { id: "spanish", label: "Spanish" },
    { id: "french", label: "French" },
    { id: "german", label: "German" },
    { id: "chinese", label: "Chinese" },
    { id: "japanese", label: "Japanese" },
    { id: "korean", label: "Korean" },
    { id: "portuguese", label: "Portuguese" },
    { id: "arabic", label: "Arabic" },
    { id: "russian", label: "Russian" },
];

export const courseLevelOptions = [
    { id: "beginner", label: "Beginner" },
    { id: "intermediate", label: "Intermediate" },
    { id: "advanced", label: "Advanced" },
];

export const courseCategories = [
    { id: "web-development", label: "Web Development" },
    { id: "backend-development", label: "Backend Development" },
    { id: "data-science", label: "Data Science" },
    { id: "machine-learning", label: "Machine Learning" },
    { id: "artificial-intelligence", label: "Artificial Intelligence" },
    { id: "cloud-computing", label: "Cloud Computing" },
    { id: "cyber-security", label: "Cyber Security" },
    { id: "mobile-development", label: "Mobile Development" },
    { id: "game-development", label: "Game Development" },
    { id: "software-engineering", label: "Software Engineering" },
];

export const courseLandingPageFormControls = [
    {
        name: "title",
        label: "Title",
        componentType: "input",
        type: "text",
        placeholder: "Enter course title",
    },
    {
        name: "category",
        label: "Category",
        componentType: "select",
        type: "text",
        placeholder: "",
        options: courseCategories,
    },
    {
        name: "level",
        label: "Level",
        componentType: "select",
        type: "text",
        placeholder: "",
        options: courseLevelOptions,
    },
    {
        name: "primaryLanguage",
        label: "Primary Language",
        componentType: "select",
        type: "text",
        placeholder: "",
        options: languageOptions,
    },
    {
        name: "subtitle",
        label: "Subtitle",
        componentType: "input",
        type: "text",
        placeholder: "Enter course subtitle",
    },
    {
        name: "description",
        label: "Description",
        componentType: "textarea",
        type: "text",
        placeholder: "Enter course description",
    },
    {
        name: "pricing",
        label: "Pricing",
        componentType: "input",
        type: "number",
        placeholder: "Enter course pricing",
    },
    {
        name: "objectives",
        label: "Objectives",
        componentType: "textarea",
        type: "text",
        placeholder: "Enter course objectives",
    },
    {
        name: "welcomeMessage",
        label: "Welcome Message",
        componentType: "textarea",
        placeholder: "Welcome message for students",
    },
];


export const initialCourseLandingFormData = {
    title: "",
    category: "",
    level: "",
    primaryLanguage: "",
    subtitle: "",
    description: "",
    pricing: "",
    objectives: "",
    welcomeMessage: "",
};

export const courseCurriculumInitialFormData = [
    {
        title: "",
        videoUrl: "",
        isFreePreview: false,
        public_id: "",

    }
]

export const sortOptions = [
   
    { id: "price-low-to-high", label: "Price: Low to High" },
    { id: "price-high-to-low", label: "Price: High to Low" },
    { id: "rating-low-to-high", label: "Rating: Low to High" },
    { id: "rating-high-to-low", label: "Rating: High to Low" },
    { id: "title-a-z", label: "Title: A to Z" },
    { id: "title-z-a", label: "Title: Z to A" },
]

export const filterOptions = {
  category: courseCategories,
  level: courseLevelOptions,
  primaryLanguage: languageOptions,
}
