function RecentTasks({ data }) {
    return (
        <div className="card shadow mt-4">
            <div className="card-body">

                <h5 className="mb-3">Recent Tasks</h5>

                <div className="table-responsive">

                    <table className="table table-hover table-striped align-middle">

                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Task</th>
                                <th>Worker</th>
                                <th>Priority</th>
                                <th>Status</th>
                                <th>Due Date</th>
                            </tr>
                        </thead>

                        <tbody>

                            {data.length === 0 ? (

                                <tr>
                                    <td colSpan="6" className="text-center">
                                        No Tasks Found
                                    </td>
                                </tr>

                            ) : (

                                data.map(task => (

                                    <tr key={task.task_id}>

                                        <td>{task.task_id}</td>

                                        <td>{task.task_title}</td>

                                        <td>{task.full_name}</td>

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
                                            <span
                                                className={
                                                    task.status === "Completed"
                                                        ? "badge bg-success"
                                                        : task.status === "In Progress"
                                                        ? "badge bg-primary"
                                                        : "badge bg-secondary"
                                                }
                                            >
                                                {task.status}
                                            </span>
                                        </td>

                                        <td>
                                            {new Date(task.due_date).toLocaleDateString()}
                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>
        </div>
    );
}

export default RecentTasks;