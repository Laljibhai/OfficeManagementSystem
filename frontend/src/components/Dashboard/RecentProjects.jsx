function RecentProjects({ data }) {
    return (
        <div className="card shadow mt-4">
            <div className="card-body">

                <h5 className="mb-3">Recent Projects</h5>

                <div className="table-responsive">

                    <table className="table table-hover table-striped align-middle">

                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Project</th>
                                <th>Client</th>
                                <th>Status</th>
                                <th>Start Date</th>
                            </tr>
                        </thead>

                        <tbody>

                            {data.length === 0 ? (

                                <tr>
                                    <td colSpan="5" className="text-center">
                                        No Projects Found
                                    </td>
                                </tr>

                            ) : (

                                data.map(project => (

                                    <tr key={project.project_id}>

                                        <td>{project.project_id}</td>

                                        <td>{project.project_name}</td>

                                        <td>{project.client_name}</td>

                                        <td>

                                            <span
                                                className={
                                                    project.status === "Completed"
                                                        ? "badge bg-success"
                                                        : project.status === "Running"
                                                        ? "badge bg-primary"
                                                        : "badge bg-warning text-dark"
                                                }
                                            >
                                                {project.status}
                                            </span>

                                        </td>

                                        <td>
                                            {new Date(project.start_date).toLocaleDateString()}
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

export default RecentProjects;