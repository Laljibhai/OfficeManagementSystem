import { useEffect, useState } from "react";
import * as bootstrap from "bootstrap";
import api from "../../services/api";

export default function EditTaskModal({ task, refresh }) {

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

    useEffect(() => {

        if (task) {

            setForm({
                project_id: task.project_id || "",
                assigned_to: task.assigned_to || "",
                task_title: task.task_title || "",
                task_description: task.task_description || "",
                priority: task.priority || "Medium",
                status: task.status || "Pending",
                start_date: task.start_date?.substring(0, 10) || "",
                due_date: task.due_date?.substring(0, 10) || "",
                completed_date: task.completed_date?.substring(0, 10) || "",
                estimated_hours: task.estimated_hours || "",
                actual_hours: task.actual_hours || "",
                progress: task.progress || 0
            });

        }

    }, [task]);

    const loadProjects = async () => {

        const res = await api.get("/projects", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        setProjects(res.data);

    };

    const loadWorkers = async () => {

        const res = await api.get("/workers", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        setWorkers(res.data.workers);

    };

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const updateTask = async (e) => {

        e.preventDefault();

        try {

            const data = {
                ...form,
                start_date: form.start_date || null,
                due_date: form.due_date || null,
                completed_date: form.completed_date || null,
                estimated_hours: form.estimated_hours || null,
                actual_hours: form.actual_hours || null,
                progress: form.progress || 0
            };

            console.log("Update Data:", data);


            await api.put(
                `/tasks/${task.task_id}`,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const modal = bootstrap.Modal.getInstance(
                document.getElementById("editTaskModal")
            );

            if (modal) {
                modal.hide();
            }

            // Backdrop દૂર કરો
            document.querySelectorAll(".modal-backdrop").forEach(el => el.remove());
            document.body.classList.remove("modal-open");
            document.body.style = "";

            await refresh();

        } catch (err) {
            console.log(err.response?.data);
            alert(err.response?.data?.message || "Update Failed");
        }

    };

    return (

        <div className="modal fade" id="editTaskModal">

            <div className="modal-dialog modal-lg">

                <div className="modal-content">

                    <form onSubmit={updateTask}>

                        <div className="modal-header">

                            <h5>Edit Task</h5>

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

                                    <label>Progress</label>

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

                                <div className="col-md-6 mb-3">

                                    <label>Actual Hours</label>

                                    <input
                                        type="number"
                                        step="0.01"
                                        className="form-control"
                                        name="actual_hours"
                                        value={form.actual_hours}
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
                                Update Task
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );

}