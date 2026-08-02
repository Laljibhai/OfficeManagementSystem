import { useEffect, useState } from "react";
import api from "../../services/api";
import AddTaskModal from "../../components/Tasks/AddTaskModal";
import EditTaskModal from "../../components/Tasks/EditTaskModal";

export default function Tasks() {

    const [tasks, setTasks] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedTask, setSelectedTask] = useState(null);

    const token = localStorage.getItem("token");

    const loadTasks = async () => {
        try {

            const res = await api.get("/tasks", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setTasks(res.data);

        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        loadTasks();
    }, []);

    const deleteTask = async (id) => {

        if (!window.confirm("Delete this task?")) return;

        try {

            await api.delete(`/tasks/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            loadTasks();

        } catch (err) {
            console.log(err);
        }
    };

    const filtered = tasks.filter(t =>
        t.task_title?.toLowerCase().includes(search.toLowerCase()) ||
        t.project_name?.toLowerCase().includes(search.toLowerCase()) ||
        t.worker_name?.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="container-fluid mt-4">

            <div className="d-flex justify-content-between align-items-center mb-3">

                <h3>Tasks</h3>

                <button
                    className="btn btn-primary"
                    data-bs-toggle="modal"
                    data-bs-target="#addTaskModal"
                >
                    Add Task
                </button>

            </div>

            <input
                className="form-control mb-3"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>ID</th>
                        <th>Title</th>
                        <th>Project</th>
                        <th>Worker</th>
                        <th>Status</th>
                        <th>Priority</th>
                        <th>Progress</th>
                        <th>Due Date</th>
                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {filtered.map(task => (

                        <tr key={task.task_id}>

                            <td>{task.task_id}</td>

                            <td>{task.task_title}</td>

                            <td>{task.project_name}</td>

                            <td>{task.worker_name}</td>

                            <td>

                                <span className="badge bg-info">
                                    {task.status}
                                </span>

                            </td>

                            <td>

                                <span
                                    className={
                                        task.priority === "High"
                                            ? "badge bg-danger"
                                            : task.priority === "Medium"
                                            ? "badge bg-warning text-dark"
                                            : "badge bg-success"
                                    }
                                >
                                    {task.priority}
                                </span>

                            </td>

                            <td>

                                <div
                                    className="progress"
                                    style={{ height: "20px" }}
                                >
                                    <div
                                        className="progress-bar"
                                        style={{
                                            width: `${task.progress || 0}%`
                                        }}
                                    >
                                        {task.progress || 0}%
                                    </div>
                                </div>

                            </td>

                            <td>{task.due_date?.substring(0,10)}</td>

                            <td>

                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    data-bs-toggle="modal"
                                    data-bs-target="#editTaskModal"
                                    onClick={() =>
                                        setSelectedTask(task)
                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() =>
                                        deleteTask(task.task_id)
                                    }
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

            <AddTaskModal refresh={loadTasks} />

            <EditTaskModal
                task={selectedTask}
                refresh={loadTasks}
            />

        </div>

    );

}