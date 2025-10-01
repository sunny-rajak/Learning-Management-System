import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo">
                EceraLMS
            </Link>

            <div className="navbar-links">
                <Link to="/">Home</Link>

                {!user && <Link to="/login">Login</Link>}
                {!user && <Link to="/register">Register</Link>}

                {user && user.role === "student" && (
                    <Link to="/student/dashboard" className="navbar-link">
                        My Courses
                    </Link>
                )}

                {user && user.role === "instructor" && (
                    <Link to="/instructor/dashboard" className="navbar-link">
                        Instructor Dashboard
                    </Link>
                )}

                {user && (
                    <span>
                        {user.name}{" "}
                        <button
                            className="btn btn-danger"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </span>
                )}
            </div>
        </nav>
    );
}
