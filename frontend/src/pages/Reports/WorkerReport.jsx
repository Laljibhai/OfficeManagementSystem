// function WorkerReport() {
//     return (
//         <div className="container-fluid p-4">
//             <h2>Worker Report</h2>
//         </div>
//     );
// }

// export default WorkerReport;

import { useEffect, useState } from "react";
import api from "../../services/api";

function WorkerReport() {

    const [workers, setWorkers] = useState([]);
    const [search, setSearch] = useState("");

    const token = localStorage.getItem("token");

    useEffect(() => {
        loadWorkers();
    }, []);

    const loadWorkers = async () => {

        try {

            const res = await api.get("/reports/workers", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setWorkers(res.data);

        } catch (err) {

            console.error(err);

        }

    };

    const filtered = workers.filter(worker =>
        worker.full_name?.toLowerCase().includes(search.toLowerCase()) ||
        worker.mobile?.includes(search) ||
        worker.department?.toLowerCase().includes(search.toLowerCase()) ||
        worker.designation?.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="container-fluid mt-4">

            <h2>Worker Report</h2>

            <hr />

            <input
                type="text"
                className="form-control mb-3"
                placeholder="Search Worker..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <table className="table table-bordered table-striped table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>ID</th>
                        <th>Name</th>
                        <th>Mobile</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Designation</th>
                        <th>Joining Date</th>
                        <th>City</th>
                        <th>Salary</th>
                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                    {filtered.map(worker => (

                        <tr key={worker.worker_id}>

                            <td>{worker.worker_id}</td>
                            <td>{worker.full_name}</td>
                            <td>{worker.mobile}</td>
                            <td>{worker.email}</td>
                            <td>{worker.department}</td>
                            <td>{worker.designation}</td>
                            <td>{worker.joining_date?.substring(0,10)}</td>
                            <td>{worker.city}</td>
                            <td>{worker.salary}</td>

                            <td>

                                {worker.is_active ?

                                    <span className="badge bg-success">
                                        Active
                                    </span>

                                    :

                                    <span className="badge bg-danger">
                                        Inactive
                                    </span>

                                }

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default WorkerReport;