import * as bootstrap from "bootstrap";
import { useEffect, useState } from "react";
import api from "../../services/api";
function EditWorkerModal({ worker, onSuccess }) {
    const [form, setForm] = useState({
        full_name: "",
        department: "",
        designation: "",
        mobile: "",
        email: "",
        joining_date: "",
        is_active: true
    });
    useEffect(() => {
        if (worker) {
            setForm({
                full_name: worker.full_name || "",
                department: worker.department || "",
                designation: worker.designation || "",
                mobile: worker.mobile || "",
                email: worker.email || "",
                joining_date: worker.joining_date
                    ? worker.joining_date.substring(0, 10)
                    : "",
                is_active: worker.is_active
            });
        }
    }, [worker]);
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value
        });
    };
    const updateWorker = async () => {
        try {
            const token = localStorage.getItem("token");
            await api.put(`/workers/${worker.worker_id}`, form, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            alert("Worker updated successfully.");
            onSuccess();
            window.location.reload();
        } catch (err) {
            console.error(err);
            alert("Update failed.");
        }
    };
    return (
        <div className="modal fade" id="editWorkerModal" tabIndex="-1">
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5>Edit Worker</h5>
                        <button
                            className="btn-close"
                            data-bs-dismiss="modal"
                        ></button>
                    </div>
                    <div className="modal-body">
                        <input
                            className="form-control mb-2"
                            name="full_name"
                            value={form.full_name}
                            onChange={handleChange}
                            placeholder="Full Name"
                        />
                        <input
                            className="form-control mb-2"
                            name="department"
                            value={form.department}
                            onChange={handleChange}
                            placeholder="Department"
                        />
                        <input
                            className="form-control mb-2"
                            name="designation"
                            value={form.designation}
                            onChange={handleChange}
                            placeholder="Designation"
                        />
                        <input
                            className="form-control mb-2"
                            name="mobile"
                            value={form.mobile}
                            onChange={handleChange}
                            placeholder="Mobile"
                        />
                        <input
                            className="form-control mb-2"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Email"
                        />
                        <input
                            type="date"
                            className="form-control mb-2"
                            name="joining_date"
                            value={form.joining_date}
                            onChange={handleChange}
                        />
                        <div className="form-check">
                            <input
                                type="checkbox"
                                className="form-check-input"
                                name="is_active"
                                checked={form.is_active}
                                onChange={handleChange}
                            />
                            <label className="form-check-label">
                                Active
                            </label>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button
                            className="btn btn-secondary"
                            data-bs-dismiss="modal"
                        >
                            Close
                        </button>
                        <button
                            className="btn btn-success"
                            onClick={updateWorker}
                        >
                            Update
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default EditWorkerModal;