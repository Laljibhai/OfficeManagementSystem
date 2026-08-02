import EditProjectModal from "./EditProjectModal";
import AddProjectModal from "./AddProjectModal";
import { useEffect, useState } from "react";
import api from "../../services/api";
function Projects() {
    const [showModal, setShowModal] = useState(false);
    const [projects, setProjects] = useState([]);
    const [editModal, setEditModal] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);
    useEffect(() => {
        loadProjects();
    }, []);
    const loadProjects = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await api.get("/projects", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setProjects(res.data);
            console.log("Projects:", res.data);
        } catch (err) {
            console.log(err);
        }
    };
    const deleteProject = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this project?"
        );
        if (!confirmDelete) return;
        try {
            const token = localStorage.getItem("token");
            await api.delete(`/projects/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            alert("Project Deleted Successfully");
            loadProjects();
        } catch (err) {
            console.log(err);
            console.log(err.response);
            alert(
                err.response?.data?.error ||
                err.response?.data?.message ||
                err.message
            );
        }
    };
    return (
        <div className="container-fluid">
            <div className="d-flex justify-content-between mb-3">
                <h2>Projects</h2>
                <button
                    className="btn btn-success"
                    onClick={() => setShowModal(true)}
                >
                    + Add Project
                </button>
            </div>
            {showModal && (
                <AddProjectModal
                    onSuccess={() => {
                        loadProjects();
                        setShowModal(false);
                    }}
                    onClose={() => setShowModal(false)}
                />
            )}
            {editModal && selectedProject && (
                <EditProjectModal
                    project={selectedProject}
                    onSuccess={() => {
                        loadProjects();
                        setEditModal(false);
                    }}
                    onClose={() => setEditModal(false)}
                />
            )}
            <table className="table table-bordered table-striped table-hover">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Project Name</th>
                        <th>Client</th>
                        <th>Type</th>
                        <th>Location</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {projects.map(project => (
                        <tr key={project.project_id}>
                            <td>{project.project_id}</td>
                            <td>{project.project_name}</td>
                            <td>{project.client_name}</td>
                            <td>{project.project_type}</td>
                            <td>{project.location}</td>
                            <td>
                                <span className={`badge ${project.status === "Running"
                                    ? "bg-success"
                                    : "bg-warning"
                                    }`}>
                                    {project.status}
                                </span>
                            </td>
                            <td>
                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() => {
                                        setSelectedProject(project);
                                        setEditModal(true);
                                    }}
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => deleteProject(project.project_id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
export default Projects;