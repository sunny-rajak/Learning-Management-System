import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CourseDetail from "./pages/CourseDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import InstructorDashboard from "./pages/InstructorDashboard";
import EditCourse from "./pages/EditCourse";
import CreateCourse from "./pages/CreateCourse";

function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/courses/:id" element={<CourseDetail />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                    path="/student/dashboard"
                    element={<StudentDashboard />}
                />
                <Route
                    path="/instructor/dashboard"
                    element={<InstructorDashboard />}
                />
                <Route
                    path="/instructor/create-course"
                    element={<CreateCourse />}
                />
                <Route
                    path="/instructor/edit-course/:id"
                    element={<EditCourse />}
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
