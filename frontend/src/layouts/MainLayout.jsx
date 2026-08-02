import { Outlet, Link, useNavigate } from "react-router-dom";
function MainLayout() {
    const navigate = useNavigate();
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };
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
                        <button
                            className="btn btn-danger mt-3"
                            onClick={logout}
                        >
                            Logout
                        </button>
                    </div>
                </div>
                {/* Main Content */}
                <div className="col-md-10">
                    <nav className="navbar bg-primary text-white p-3">
                        <h4>Office Management System</h4>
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