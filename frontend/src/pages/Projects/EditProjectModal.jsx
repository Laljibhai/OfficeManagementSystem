import { useState } from "react";
import api from "../../services/api";
function EditProjectModal({ project, onSuccess, onClose }) {
    const [client_id, setClientId] = useState(project.client_id);
    const [project_name, setProjectName] = useState(project.project_name);
    const [project_type, setProjectType] = useState(project.project_type || "");
    const [location, setLocation] = useState(project.location || "");
    const [status, setStatus] = useState(project.status || "Pending");
    const updateProject = async () => {
        try {
            const token = localStorage.getItem("token");
            await api.put(
                `/projects/${project.project_id}`,
                {
                    client_id,
                    project_name,
                    project_type,
                    location,
                    status
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            alert("Project Updated Successfully");
            onSuccess();
        } catch (err) {
            console.log(err);
            alert(
                err.response?.data?.error ||
                err.response?.data?.message ||
                "Unable to Update Project"
            );
        }
    };
    return (
        <div
            className="modal d-block"
            style={{ background: "rgba(0,0,0,.5)" }}
        >
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5>Edit Project</h5>
                        <button
                            className="btn-close"
                            onClick={onClose}
                        />
                    </div>
                    <div className="modal-body">
                        <input
                            className="form-control mb-2"
                            placeholder="Project Name"
                            value={project_name}
                            onChange={(e) => setProjectName(e.target.value)}
                        />
                        <input
                            className="form-control mb-2"
                            placeholder="Project Type"
                            value={project_type}
                            onChange={(e) => setProjectType(e.target.value)}
                        />
                        <input
                            className="form-control mb-2"
                            placeholder="Location"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />
                        <select
                            className="form-select"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option>Pending</option>
                            <option>Running</option>
                            <option>Completed</option>
                        </select>
                    </div>
                    <div className="modal-footer">
                        <button
                            className="btn btn-secondary"
                            onClick={onClose}
                        >
                            Cancel
                        </button>
                        <button
                            className="btn btn-success"
                            onClick={updateProject}
                        >
                            Update Project
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default EditProjectModal;