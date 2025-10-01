import { useEffect, useState } from "react";
import axios from "../api/axios";
import { Link } from "react-router-dom";
import "../styles/Card.css";

const Home = () => {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const res = await axios.get("/courses");
                setCourses(res.data);
            } catch (err) {
                console.error("Error fetching courses:", err);
            }
        };
        fetchCourses();
    }, []);

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Available Courses</h1>
            </div>

            {courses.length === 0 ? (
                <p>No courses found</p>
            ) : (
                <div className="card-grid">
                    {courses.map((course) => (
                        <Link
                            to={`/courses/${course._id}`}
                            key={course._id}
                            className="card"
                        >
                            <img
                                src={course.thumbnail}
                                alt={course.title}
                                className="card-img"
                            />
                            <div className="card-body">
                                <h2>{course.title}</h2>
                                <p>{course.description}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home;
