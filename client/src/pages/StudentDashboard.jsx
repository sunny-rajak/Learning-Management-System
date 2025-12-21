import { useEffect, useState } from "react";
import axios from "../api/axios";
import { Link } from "react-router-dom";
import "../styles/Card.css";

export default function StudentDashboard() {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        const fetchEnrolledCourses = async () => {
            try {
                const res = await axios.get("/enrollments/my-enrollments");
                setCourses(res.data);
            } catch (err) {
                console.error("Error fetching enrolled courses:", err);
            }
        };
        fetchEnrolledCourses();
    }, []);

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>🎓 My Enrolled Courses</h1>
            </div>

            {courses.length === 0 ? (
                <p>You are not enrolled in any courses yet.</p>
            ) : (
                <div className="card-grid">
                    {courses
                        .filter((enrollment) => enrollment.course)
                        .map((enrollment) => (
                            <Link
                                to={`/courses/${enrollment.course._id}`}
                                key={enrollment._id}
                                className="card"
                            >
                                <img
                                    src={enrollment.course.thumbnail}
                                    alt={enrollment.course.title}
                                    className="card-img"
                                />
                                <div className="card-body">
                                    <h2>{enrollment.course.title}</h2>
                                    <p>{enrollment.course.description}</p>
                                </div>
                            </Link>
                        ))}
                </div>
            )}
        </div>
    );
}
