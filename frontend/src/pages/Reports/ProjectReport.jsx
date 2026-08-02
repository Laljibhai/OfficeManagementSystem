// function ProjectReport() {
//     return (
//         <div className="container-fluid p-4">
//             <h2>Project Report</h2>
//         </div>
//     );
// }

// export default ProjectReport;

import { useEffect, useState } from "react";
import api from "../../services/api";

function ProjectReport() {

    const [projects, setProjects] = useState([]);
    const [search, setSearch] = useState("");

    const token = localStorage.getItem("token");

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = async () => {

        try {

            const res = await api.get("/reports/projects", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setProjects(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    const filtered = projects.filter(project =>
        project.project_name?.toLowerCase().includes(search.toLowerCase()) ||
        project.client_name?.toLowerCase().includes(search.toLowerCase()) ||
        project.project_type?.toLowerCase().includes(search.toLowerCase()) ||
        project.status?.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="container-fluid mt-4">

            <h2>Project Report</h2>

            <hr />

            <input
                type="text"
                className="form-control mb-3"
                placeholder="Search Project..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <table className="table table-bordered table-hover table-striped">

                <thead className="table-dark">

                    <tr>

                        <th>ID</th>
                        <th>Project</th>
                        <th>Client</th>
                        <th>Type</th>
                        <th>Location</th>
                        <th>Start</th>
                        <th>End</th>
                        <th>Estimated Cost</th>
                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                    {filtered.map(project => (

                        <tr key={project.project_id}>

                            <td>{project.project_id}</td>
                            <td>{project.project_name}</td>
                            <td>{project.client_name}</td>
                            <td>{project.project_type}</td>
                            <td>{project.location}</td>

                            <td>
                                {project.start_date?.substring(0,10)}
                            </td>

                            <td>
                                {project.end_date?.substring(0,10)}
                            </td>

                            <td>
                                ₹ {project.estimated_cost}
                            </td>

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

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default ProjectReport;