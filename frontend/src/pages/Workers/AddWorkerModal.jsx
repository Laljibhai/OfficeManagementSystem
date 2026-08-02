import { useState } from "react";
import api from "../../services/api";
import * as bootstrap from "bootstrap";
function AddWorkerModal({ onSuccess }) {
    const [form, setForm] = useState({
        full_name: "",
        department: "",
        designation: "",
        mobile: "",
        email: "",
        address: "",
        city: "",
        state: "",
        salary: "",
        joining_date: ""
    });
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };
    const saveWorker = async () => {
        try {
            const token = localStorage.getItem("token");
            await api.post("/workers", form, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            alert("Worker added successfully.");
            // Reset form
            setForm({
                full_name: "",
                department: "",
                designation: "",
                mobile: "",
                email: "",
                address: "",
                city: "",
                state: "",
                salary: "",
                joining_date: ""
            });
            onSuccess();
            const modal = bootstrap.Modal.getInstance(
                document.getElementById("addWorkerModal")
            );
            modal.hide();
            setTimeout(() => {
                window.location.reload();
            }, 300);
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Failed to save worker.");
        }
    };
    return (
        <div className="modal fade" id="addWorkerModal" tabIndex="-1">
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5>Add Worker</h5>
                        <button
                            className="btn-close"
                            data-bs-dismiss="modal"
                        ></button>
                    </div>
                    <div className="modal-body">
                        <div className="row g-3">
                            <div className="col-md-6">
                                <input
                                    className="form-control"
                                    placeholder="Full Name"
                                    name="full_name"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-md-6">
                                <input
                                    className="form-control"
                                    placeholder="Department"
                                    name="department"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-md-6">
                                <input
                                    className="form-control"
                                    placeholder="Designation"
                                    name="designation"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-md-6">
                                <input
                                    className="form-control"
                                    placeholder="Mobile"
                                    name="mobile"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-md-6">
                                <input
                                    className="form-control"
                                    placeholder="Email"
                                    name="email"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-md-6">
                                <input
                                    className="form-control"
                                    placeholder="Salary"
                                    name="salary"
                                    type="number"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-12">
                                <textarea
                                    className="form-control"
                                    placeholder="Address"
                                    name="address"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-md-4">
                                <input
                                    className="form-control"
                                    placeholder="City"
                                    name="city"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-md-4">
                                <input
                                    className="form-control"
                                    placeholder="State"
                                    name="state"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-md-4">
                                <input
                                    className="form-control"
                                    type="date"
                                    name="joining_date"
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button
                            className="btn btn-secondary"
                            data-bs-dismiss="modal"
                        >
                            Cancel
                        </button>
                        <button
                            className="btn btn-primary"
                            onClick={saveWorker}
                        >
                            Save
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default AddWorkerModal;