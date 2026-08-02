import { useEffect, useState } from "react";
import api from "../../services/api";
function AddProjectModal({ onSuccess, onClose }) {
    const [clients, setClients] = useState([]);
    const [client_id, setClientId] = useState("");
    const [project_name, setProjectName] = useState("");
    const [project_type, setProjectType] = useState("");
    const [location, setLocation] = useState("");
    const [start_date, setStartDate] = useState("");
    const [end_date, setEndDate] = useState("");
    const [estimated_cost, setEstimatedCost] = useState("");
    const [status, setStatus] = useState("Pending");
    const [description, setDescription] = useState("");
    useEffect(() => {
        loadClients();
    }, []);
    const loadClients = async () => {
        const token = localStorage.getItem("token");
        const res = await api.get("/clients", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        setClients(res.data);
    };
    const saveProject = async () => {
        try {
            const token = localStorage.getItem("token");
            await api.post(
                "/projects",
                {
                    client_id,
                    project_name,
                    project_type,
                    location,
                    start_date,
                    end_date,
                    estimated_cost,
                    status,
                    description
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            alert("Project Added Successfully");
            onSuccess();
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
        <div className="modal d-block" style={{ background: "rgba(0,0,0,.5)" }}>
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5>Add Project</h5>
                        <button
                            className="btn-close"
                            onClick={onClose}
                        ></button>
                    </div>
                    <div className="modal-body">
                        <select
                            className="form-select mb-2"
                            value={client_id}
                            onChange={(e) => setClientId(e.target.value)}
                        >
                            <option value="">Select Client</option>
                            {clients.map(client => (
                                <option
                                    key={client.client_id}
                                    value={client.client_id}
                                >
                                    {client.client_name}
                                </option>
                            ))}
                        </select>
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
                        <input
                            type="date"
                            className="form-control mb-2"
                            value={start_date}
                            onChange={(e) => setStartDate(e.target.value)}
                        />
                        <input
                            type="date"
                            className="form-control mb-2"
                            value={end_date}
                            onChange={(e) => setEndDate(e.target.value)}
                        />
                        <input
                            type="number"
                            className="form-control mb-2"
                            placeholder="Estimated Cost"
                            value={estimated_cost}
                            onChange={(e) => setEstimatedCost(e.target.value)}
                        />
                        <select
                            className="form-select mb-2"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="Pending">Pending</option>
                            <option value="Running">Running</option>
                            <option value="Completed">Completed</option>
                        </select>
                        <textarea
                            className="form-control mb-2"
                            rows="3"
                            placeholder="Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        ></textarea>
                        {/* We'll add the remaining fields in the next step */}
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
                            onClick={saveProject}
                        >
                            Save Project
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default AddProjectModal;