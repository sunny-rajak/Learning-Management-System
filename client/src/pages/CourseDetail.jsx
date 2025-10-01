import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axios";
import "../styles/CourseDetail.css";

export default function CourseDetail() {
    const { id } = useParams();
    const [course, setCourse] = useState(null);
    const [enrollment, setEnrollment] = useState(null);
    const [roster, setRoster] = useState([]);
    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        const fetchCourseData = async () => {
            try {
                const res = await axios.get(`/courses/${id}`);
                const courseData = res.data;
                setCourse(courseData);

                if (user) {
                    if (user.role === "student") {
                        const enrollRes = await axios.get(
                            "/enrollments/my-enrollments"
                        );
                        const found = enrollRes.data.find(
                            (e) => e.course._id === id
                        );
                        if (found) setEnrollment(found);
                    }
                    if (
                        user.role === "instructor" &&
                        courseData.instructor &&
                        user.id === courseData.instructor._id
                    ) {
                        const rosterRes = await axios.get(
                            `/courses/${id}/enrollments`
                        );
                        setRoster(rosterRes.data);
                    }
                }
            } catch (err) {
                console.error("Failed to fetch course data:", err);
            }
        };
        fetchCourseData();
    }, [id, user?.id]);

    const handleEnroll = async () => {
        try {
            await axios.post(`/enrollments/courses/${id}/enroll`);
            const enrollRes = await axios.get("/enrollments/my-enrollments");
            const found = enrollRes.data.find((e) => e.course._id === id);
            setEnrollment(found);
            alert("Enrolled!");
        } catch (err) {
            alert(err.response?.data?.msg || "Enroll failed");
        }
    };

    const handleUnenroll = async () => {
        try {
            await axios.post(`/enrollments/courses/${id}/unenroll`);
            setEnrollment(null);
            alert("Unenrolled");
        } catch (err) {
            alert(err.response?.data?.msg || "Unenroll failed");
        }
    };

    const markComplete = async (lessonText) => {
        try {
            const res = await axios.post(
                `/enrollments/courses/${id}/complete`,
                { lessonText }
            );
            setEnrollment(res.data);
        } catch (err) {
            alert(err.response?.data?.msg || "Failed");
        }
    };

    if (!course) return <div>Loading...</div>;

    return (
        <div className="page-container">
            <h1>{course.title}</h1>
            <p>{course.description}</p>

            {user?.role === "student" && (
                <div className="enroll-controls">
                    {!enrollment ? (
                        <button
                            onClick={handleEnroll}
                            className="btn btn-primary"
                        >
                            Enroll
                        </button>
                    ) : (
                        <>
                            <div className="progress-text">
                                Progress: {enrollment.progress}%
                            </div>
                            <button
                                onClick={handleUnenroll}
                                className="btn btn-danger"
                            >
                                Unenroll
                            </button>
                        </>
                    )}
                </div>
            )}

            <h3>Modules:</h3>
            <div className="course-modules">
                {course.modules.map((m) => (
                    <div key={m._id} className="module-card">
                        <h4>{m.title}</h4>
                        <ul>
                            {m.lessons.map((l, idx) => (
                                <li key={idx}>
                                    {l}
                                    {enrollment && (
                                        <>
                                            {enrollment.completedLessons.includes(
                                                l
                                            ) ? (
                                                <span className="lesson-completed-badge">
                                                    ✓ Completed
                                                </span>
                                            ) : (
                                                <button
                                                    onClick={() =>
                                                        markComplete(l)
                                                    }
                                                    className="btn btn-lesson-complete"
                                                >
                                                    Mark complete
                                                </button>
                                            )}
                                        </>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {user?.role === "instructor" &&
                course?.instructor &&
                user?.id === course.instructor._id && (
                    <div className="instructor-roster">
                        <h2>Student Roster</h2>
                        {roster.length > 0 ? (
                            <table className="roster-table">
                                <thead>
                                    <tr>
                                        <th>Student Name</th>
                                        <th>Email</th>
                                        <th>Progress</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {roster.map((enr) => (
                                        <tr key={enr._id}>
                                            <td>{enr.student?.name}</td>
                                            <td>{enr.student?.email}</td>
                                            <td>{enr.progress}%</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <p>No students have enrolled in this course yet.</p>
                        )}
                    </div>
                )}
        </div>
    );
}
