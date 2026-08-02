import { useEffect, useState } from "react";
import * as bootstrap from "bootstrap";
import api from "../../services/api";


export default function AddTaskModal({ refresh }) {

    const token = localStorage.getItem("token");

    const [projects, setProjects] = useState([]);
    const [workers, setWorkers] = useState([]);

    const [form, setForm] = useState({
        project_id: "",
        assigned_to: "",
        task_title: "",
        task_description: "",
        priority: "Medium",
        status: "Pending",
        start_date: "",
        due_date: "",
        completed_date: "",
        estimated_hours: "",
        actual_hours: "",
        progress: 0
    });

    useEffect(() => {
        loadProjects();
        loadWorkers();
    }, []);

    const loadProjects = async () => {
        try {
            const res = await api.get("/projects", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            console.log("Projects:", res.data);
            setProjects(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    const loadWorkers = async () => {
        try {
            const res = await api.get("/workers", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            console.log("Workers:", res.data);
            setWorkers(res.data.workers);
        } catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const saveTask = async (e) => {

        e.preventDefault();

        try {
            console.log("Submitting:", form);
            await api.post("/tasks", form, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const modalEl = document.getElementById("addTaskModal");
            const modal = bootstrap.Modal.getInstance(modalEl);

            if (modal) {
                modal.hide();
            }

            // Bootstrap backdrop દૂર કરો
            document.querySelectorAll(".modal-backdrop").forEach(el => el.remove());
            document.body.classList.remove("modal-open");
            document.body.style = "";

            refresh();

            refresh();

            setForm({
                project_id: "",
                assigned_to: "",
                task_title: "",
                task_description: "",
                priority: "Medium",
                status: "Pending",
                start_date: "",
                due_date: "",
                completed_date: "",
                estimated_hours: "",
                actual_hours: "",
                progress: 0
            });

        } catch (err) {
            console.log("Error:", err.response?.data);
            alert(err.response?.data?.message || "Save Failed");
        }

    };

    return (
        <div className="modal fade" id="addTaskModal" tabIndex="-1">
            <div className="modal-dialog modal-lg">
                <div className="modal-content">

                    <form onSubmit={saveTask}>

                        <div className="modal-header">
                            <h5>Add Task</h5>
                            <button
                                className="btn-close"
                                data-bs-dismiss="modal"
                            ></button>
                        </div>

                        <div className="modal-body">

                            <div className="row">

                                <div className="col-md-6 mb-3">
                                    <label>Project</label>
                                    <select
                                        className="form-select"
                                        name="project_id"
                                        value={form.project_id}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Project</option>

                                        {projects.map(project => (
                                            <option
                                                key={project.project_id}
                                                value={project.project_id}
                                            >
                                                {project.project_name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label>Worker</label>

                                    <select
                                        className="form-select"
                                        name="assigned_to"
                                        value={form.assigned_to}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Worker</option>

                                        {workers.map(worker => (
                                            <option
                                                key={worker.worker_id}
                                                value={worker.worker_id}
                                            >
                                                {worker.full_name}
                                            </option>
                                        ))}

                                    </select>
                                </div>

                                <div className="col-md-12 mb-3">
                                    <label>Task Title</label>

                                    <input
                                        className="form-control"
                                        name="task_title"
                                        value={form.task_title}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="col-md-12 mb-3">
                                    <label>Description</label>

                                    <textarea
                                        className="form-control"
                                        rows="3"
                                        name="task_description"
                                        value={form.task_description}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="col-md-4 mb-3">
                                    <label>Priority</label>

                                    <select
                                        className="form-select"
                                        name="priority"
                                        value={form.priority}
                                        onChange={handleChange}
                                    >
                                        <option>Low</option>
                                        <option>Medium</option>
                                        <option>High</option>
                                    </select>
                                </div>

                                <div className="col-md-4 mb-3">
                                    <label>Status</label>

                                    <select
                                        className="form-select"
                                        name="status"
                                        value={form.status}
                                        onChange={handleChange}
                                    >
                                        <option>Pending</option>
                                        <option>In Progress</option>
                                        <option>Completed</option>
                                        <option>Hold</option>
                                    </select>
                                </div>

                                <div className="col-md-4 mb-3">
                                    <label>Progress (%)</label>

                                    <input
                                        type="number"
                                        className="form-control"
                                        name="progress"
                                        value={form.progress}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label>Start Date</label>

                                    <input
                                        type="date"
                                        className="form-control"
                                        name="start_date"
                                        value={form.start_date}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label>Due Date</label>

                                    <input
                                        type="date"
                                        className="form-control"
                                        name="due_date"
                                        value={form.due_date}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label>Estimated Hours</label>

                                    <input
                                        type="number"
                                        step="0.01"
                                        className="form-control"
                                        name="estimated_hours"
                                        value={form.estimated_hours}
                                        onChange={handleChange}
                                    />
                                </div>

                            </div>

                        </div>

                        <div className="modal-footer">

                            <button
                                className="btn btn-secondary"
                                data-bs-dismiss="modal"
                                type="button"
                            >
                                Close
                            </button>

                            <button
                                className="btn btn-primary"
                                type="submit"
                            >
                                Save Task
                            </button>

                        </div>

                    </form>

                </div>
            </div>
        </div>
    );
}