import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";
import "../styles/Card.css";

export default function InstructorDashboard() {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        const fetchInstructorCourses = async () => {
            try {
                const res = await axios.get("/courses/instructor/my-courses");
                setCourses(res.data);
            } catch (err) {
                console.error("Error fetching instructor courses:", err);
            }
        };
        fetchInstructorCourses();
    }, []);

    const handleDelete = async (courseId) => {
        if (
            window.confirm(
                "Are you sure you want to delete this course? This action cannot be undone."
            )
        ) {
            try {
                await axios.delete(`/courses/${courseId}`);
                setCourses(courses.filter((course) => course._id !== courseId));
                alert("Course deleted successfully.");
            } catch (err) {
                alert(err.response?.data?.msg || "Failed to delete course");
            }
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>My Courses (Instructor)</h1>
                <Link to="/instructor/create-course">
                    <button className="btn btn-primary">
                        + Create New Course
                    </button>
                </Link>
            </div>

            {courses.length === 0 ? (
                <p>You have not created any courses yet.</p>
            ) : (
                <div className="card-grid">
                    {courses.map((course) => (
                        <div key={course._id} className="card">
                            <img
                                src={course.thumbnail}
                                alt={course.title}
                                className="card-img"
                            />
                            <div className="card-body">
                                <h2>{course.title}</h2>
                                <p>{course.description}</p>
                                <p
                                    style={{
                                        fontWeight: "bold",
                                        marginTop: "10px",
                                    }}
                                >
                                    Enrollments: {course.enrollmentCount}
                                </p>
                                <div
                                    style={{
                                        marginTop: "auto",
                                        paddingTop: "10px",
                                    }}
                                >
                                    <Link
                                        to={`/courses/${course._id}`}
                                        style={{ marginRight: "10px" }}
                                    >
                                        <button className="btn">View</button>
                                    </Link>
                                    <Link
                                        to={`/instructor/edit-course/${course._id}`}
                                        style={{ marginRight: "10px" }}
                                    >
                                        <button className="btn">Edit</button>
                                    </Link>
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => handleDelete(course._id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
