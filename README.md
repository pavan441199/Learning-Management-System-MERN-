# LMS - Learning Management System

LMS is a comprehensive, full-stack Learning Management System that empowers instructors to share their knowledge and students to learn at their own pace. Built with modern technologies, it offers a seamless experience for course creation, management, and learning.

## 🚀 Features

### For Students
- **Explore Courses**: Browse a diverse range of courses across various categories.
- **Detailed Course Insights**: View comprehensive course details, objectives, and curriculum.
- **Secure Purchases**: Integrated PayPal payment gateway for safe and easy transactions.
- **Track Progress**: Keep tabs on your learning journey with built-in progress tracking.
- **Responsive UI**: Optimized for all devices, from desktops to mobile phones.

### For Instructors
- **Course Creation**: Intuitive interface to build and organize your courses.
- **Media Management**: High-performance video uploads and management powered by Cloudinary.
- **Dashboard**: Monitor your courses and student engagement from a centralized hub.
- **Curriculum Builder**: Easily structure your lessons and add free previews for students.

## � Packages & Dependencies

### Client-Side (Frontend)
- **React 19**: Core library for the user interface.
- **Vite**: Build tool and development server.
- **React Router Dom**: For seamless client-side routing.
- **Axios**: Handling API requests to the backend.
- **Radix UI & Shadcn/UI**: For accessible, high-quality UI components.
- **Tailwind CSS**: Modern utility-first styling.
- **Lucide React**: Icon library for consistent visual language.
- **Framer Motion**: Smooth, high-performance animations.
- **React Player**: Integrated video playback for course content.
- **React Confetti**: Visual celebration effects for course completion.
- **Sonner**: Elegant toast notifications.
- **Date-fns**: Robust date manipulation and formatting.

### Server-Side (Backend)
- **Express 5**: Fast and modern web framework for Node.js.
- **Mongoose**: Elegant MongoDB object modeling for data management.
- **Cloudinary**: Powerful SDK for image and video management.
- **PayPal SDK**: Integrated payment processing for secure transactions.
- **JsonWebToken (JWT)**: Secure authentication and authorization.
- **Bcryptjs**: Strong password hashing for user security.
- **Cors**: Middleware to enable Cross-Origin Resource Sharing.
- **Dotenv**: Managing environment variables securely.
- **Multer**: Handling multipart/form-data for file uploads.
- **Nodemon**: Automatic server restarts during development.

## ⚙️ Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- MongoDB account (Atlas or local)
- Cloudinary account
- PayPal Developer account

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/lms.git
   cd lms
   ```

2. **Backend Setup:**
   ```bash
   cd server
   npm install
   ```
   Create a `.env` file in the `server` directory and add:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_uri
   FRONTEND_URL=http://localhost:5173
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   PAYPAL_CLIENT_ID=your_paypal_client_id
   PAYPAL_SECRET_ID=your_paypal_secret_id
   JWT_SECRET=your_jwt_secret
   ```

3. **Frontend Setup:**
   ```bash
   cd ../client
   npm install
   ```
   Create a `.env` file in the `client` directory (if needed, otherwise configure `src/api/axiosinstance.js`):
   ```env
   VITE_API_URL=http://localhost:5000
   ```

### Running the Application

1. **Start the Backend:**
   ```bash
   cd server
   npm run dev
   ```

2. **Start the Frontend:**
   ```bash
   cd client
   npm run dev
   ```

Open your browser and navigate to `http://localhost:5173`.

## 📄 License
This project is licensed under the ISC License.
