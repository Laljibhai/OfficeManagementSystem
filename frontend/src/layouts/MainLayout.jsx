
import { FaBell, FaUserCircle } from "react-icons/fa";
import { Outlet, Link, useNavigate } from "react-router-dom";
function MainLayout() {
    const navigate = useNavigate();
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };
    const user = JSON.parse(localStorage.getItem("user"));
    return (
        <div className="container-fluid">
            <div className="row">
                {/* Sidebar */}
                <div className="col-md-2 bg-dark text-white min-vh-100 p-3">
                    <h4>OMS</h4>
                    <hr />
                    <div className="d-grid gap-2">
                        <Link className="btn btn-outline-light" to="/dashboard">Dashboard</Link>
                        <Link className="btn btn-outline-light" to="/users">Users</Link>
                        <Link className="btn btn-outline-light" to="/clients">Clients</Link>
                        <Link className="btn btn-outline-light" to="/projects">Projects</Link>
                        <Link className="btn btn-outline-light" to="/workers">Workers</Link>
                        <Link className="btn btn-outline-light" to="/tasks">Tasks</Link>
                        <Link className="btn btn-outline-light" to="/attendance">Attendance</Link>
                        <Link className="btn btn-outline-light" to="/reports">Reports</Link>
                        
                        
                    </div>
                </div>
                {/* Main Content */}
                <div className="col-md-10">
                    <nav className="navbar navbar-expand-lg bg-primary text-white px-4">

    <h4 className="mb-0">
        Office Management System
    </h4>

    <div className="ms-auto d-flex align-items-center">

        <button
            className="btn btn-primary position-relative me-3"
        >
            <FaBell size={22} />

            <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            >
                4
            </span>

        </button>

        <div className="dropdown">

            <button
                className="btn btn-primary dropdown-toggle"
                data-bs-toggle="dropdown"
            >

                <FaUserCircle
                    size={25}
                    className="me-2"
                />

                {user?.full_name || "User"}

            </button>

            <ul className="dropdown-menu dropdown-menu-end">

                <li>

                    <Link
                        className="dropdown-item"
                        to="/profile"
                    >
                        👤 My Profile
                    </Link>

                </li>

                <li>

                    <Link
                        className="dropdown-item"
                        to="/settings"
                    >
                        ⚙ Settings
                    </Link>

                </li>

                <li><hr className="dropdown-divider" /></li>

                <li>

                    <button
                        className="dropdown-item text-danger"
                        onClick={logout}
                    >
                        🚪 Logout
                    </button>

                </li>

            </ul>

        </div>

    </div>

</nav>
                    <div className="p-4">
                        <Outlet />
                    </div>
                </div>
            </div>
        </div>
    );
}
export default MainLayout;