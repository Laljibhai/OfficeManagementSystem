import * as bootstrap from "bootstrap";
import EditWorkerModal from "./EditWorkerModal";
import { useEffect, useState } from "react";
import api from "../../services/api";
import AddWorkerModal from "./AddWorkerModal";
function Workers() {
    const [workers, setWorkers] = useState([]);
    const [selectedWorker, setSelectedWorker] = useState(null);
    const loadWorkers = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await api.get("/workers", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setWorkers(res.data.workers);
        } catch (err) {
            console.error(err);
            alert("Failed to load workers");
        }
    };
    const deleteWorker = async (id) => {
        if (!window.confirm("Are you sure you want to delete this worker?"))
            return;
        try {
            const token = localStorage.getItem("token");
            await api.delete(`/workers/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            alert("Worker deleted successfully.");
            loadWorkers();
        } catch (err) {
            console.error(err);
            alert("Failed to delete worker.");
        }
    };
    useEffect(() => {
        loadWorkers();
    }, []);
    const openEdit = (worker) => {
        setSelectedWorker(worker);
        const modal = new bootstrap.Modal(
            document.getElementById("editWorkerModal")
        );
        modal.show();
    };
    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>Workers</h2>
                <button
                    className="btn btn-primary"
                    data-bs-toggle="modal"
                    data-bs-target="#addWorkerModal"
                >
                    + Add Worker
                </button>
            </div>
            <table className="table table-bordered table-hover">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Department</th>
                        <th>Designation</th>
                        <th>Mobile</th>
                        <th>Email</th>
                        <th>Joining Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {workers.length === 0 ? (
                        <tr>
                            <td colSpan="8" className="text-center">
                                No Workers Found
                            </td>
                        </tr>
                    ) : (
                        workers.map(worker => (
                            <tr key={worker.worker_id}>
                                <td>{worker.worker_id}</td>
                                <td>{worker.full_name}</td>
                                <td>{worker.department}</td>
                                <td>{worker.designation}</td>
                                <td>{worker.mobile}</td>
                                <td>{worker.email}</td>
                                <td>{worker.joining_date}</td>
                                <td>
                                    {worker.is_active ? "Active" : "Inactive"}
                                </td>
                                <td>
                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        onClick={() => openEdit(worker)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => deleteWorker(worker.worker_id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
            <AddWorkerModal onSuccess={loadWorkers} />
            <EditWorkerModal
                worker={selectedWorker}
                onSuccess={loadWorkers}
            />
        </div>
    );
}
export default Workers;