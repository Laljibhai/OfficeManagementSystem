//     function TaskReport() {
//     return (
//         <div className="container-fluid p-4">
//             <h2>Task Report</h2>
//         </div>
//     );
// }

// export default TaskReport;

import { useEffect, useState } from "react";
import api from "../../services/api";

function TaskReport() {

    const [tasks, setTasks] = useState([]);
    const [search, setSearch] = useState("");

    const token = localStorage.getItem("token");

    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {

        try {

            const res = await api.get("/reports/tasks", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setTasks(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    const filtered = tasks.filter(task =>
        task.task_title?.toLowerCase().includes(search.toLowerCase()) ||
        task.project_name?.toLowerCase().includes(search.toLowerCase()) ||
        task.full_name?.toLowerCase().includes(search.toLowerCase()) ||
        task.status?.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="container-fluid mt-4">

            <h2>Task Report</h2>

            <hr />

            <input
                className="form-control mb-3"
                placeholder="Search Task..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <table className="table table-bordered table-hover table-striped">

                <thead className="table-dark">

                    <tr>

                        <th>ID</th>
                        <th>Task</th>
                        <th>Project</th>
                        <th>Worker</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Start</th>
                        <th>Due</th>
                        <th>Progress</th>

                    </tr>

                </thead>

                <tbody>

                    {filtered.map(task => (

                        <tr key={task.task_id}>

                            <td>{task.task_id}</td>
                            <td>{task.task_title}</td>
                            <td>{task.project_name}</td>
                            <td>{task.full_name}</td>
                            <td>{task.priority}</td>
                            <td>{task.status}</td>
                            <td>{task.start_date?.substring(0,10)}</td>
                            <td>{task.due_date?.substring(0,10)}</td>
                            <td>{task.progress}%</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default TaskReport;