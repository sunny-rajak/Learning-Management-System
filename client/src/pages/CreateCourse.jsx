import { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import "../styles/Form.css";

export default function CreateCourse() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [thumbnail, setThumbnail] = useState("");
    const [modules, setModules] = useState([{ title: "", lessons: [""] }]);
    const navigate = useNavigate();

    const addModule = () => {
        setModules([...modules, { title: "", lessons: [""] }]);
    };

    const addLesson = (moduleIndex) => {
        const modulesCopy = [...modules];
        modulesCopy[moduleIndex].lessons.push("");
        setModules(modulesCopy);
    };

    const updateModuleTitle = (index, value) => {
        const modulesCopy = [...modules];
        modulesCopy[index].title = value;
        setModules(modulesCopy);
    };

    const updateLesson = (moduleIndex, lessonIndex, value) => {
        const modulesCopy = [...modules];
        modulesCopy[moduleIndex].lessons[lessonIndex] = value;
        setModules(modulesCopy);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("/courses", {
                title,
                description,
                thumbnail,
                modules,
            });
            alert("Course created successfully!");
            navigate("/instructor/dashboard");
        } catch (err) {
            alert(err.response?.data?.msg || "Create failed");
        }
    };

    return (
        <div className="page-container">
            <div
                className="form-card"
                style={{ background: "#fff", color: "#333", margin: "0 auto" }}
            >
                <h2>Create Course</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        placeholder="Course Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="form-input"
                    />
                    <textarea
                        placeholder="Course Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="form-input"
                        rows="4"
                    />
                    <input
                        placeholder="Thumbnail URL"
                        value={thumbnail}
                        onChange={(e) => setThumbnail(e.target.value)}
                        className="form-input"
                    />

                    <hr style={{ margin: "20px 0" }} />

                    <h4>Modules</h4>
                    {modules.map((module, moduleIndex) => (
                        <div key={moduleIndex} className="module-editor-block">
                            <input
                                placeholder="Module Title"
                                value={module.title}
                                onChange={(e) =>
                                    updateModuleTitle(
                                        moduleIndex,
                                        e.target.value
                                    )
                                }
                                className="form-input"
                            />
                            {module.lessons.map((lesson, lessonIndex) => (
                                <div
                                    key={lessonIndex}
                                    className="lesson-input-group"
                                >
                                    <input
                                        placeholder="Lesson Name"
                                        value={lesson}
                                        onChange={(e) =>
                                            updateLesson(
                                                moduleIndex,
                                                lessonIndex,
                                                e.target.value
                                            )
                                        }
                                        className="form-input"
                                    />
                                </div>
                            ))}
                            <button
                                type="button"
                                className="btn"
                                onClick={() => addLesson(moduleIndex)}
                            >
                                Add Lesson
                            </button>
                        </div>
                    ))}

                    <button
                        type="button"
                        className="btn"
                        onClick={addModule}
                        style={{ marginTop: "10px" }}
                    >
                        Add Module
                    </button>

                    <hr style={{ margin: "20px 0" }} />

                    <button type="submit" className="btn btn-primary">
                        Create Course
                    </button>
                </form>
            </div>
        </div>
    );
}
