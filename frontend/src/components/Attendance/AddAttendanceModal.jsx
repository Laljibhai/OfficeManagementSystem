import { Modal } from "bootstrap";
import { useEffect, useState } from "react";
import api from "../../services/api";

export default function AddAttendanceModal({ refresh }) {

    const token = localStorage.getItem("token");

    const [workers, setWorkers] = useState([]);

    const [form, setForm] = useState({
        worker_id: "",
        attendance_date: "",
        check_in: "",
        check_out: "",
        status: "Present",
        remarks: ""
    });

    useEffect(() => {
        loadWorkers();
    }, []);

    const loadWorkers = async () => {
        try {

            const res = await api.get("/workers", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            // setWorkers(res.data);
            console.log(res.data);

            setWorkers(res.data.workers || []);
        } catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const saveAttendance = async () => {
        try {
            await api.post("/attendance", form, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            // Refresh table
            if (typeof refresh === "function") {
                await refresh();
                // alert("Refresh completed");
            }

            // Reset form
            setForm({
                worker_id: "",
                attendance_date: "",
                check_in: "",
                check_out: "",
                status: "Present",
                remarks: ""
            });
            const modal = document.getElementById("closeAttendanceModal");
            if (modal) {
                modal.click();
            }

            // Close modal
            const btn = document.getElementById("closeAttendanceModal");
            if (btn) btn.click();

        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || err.message);
        }
    };

    return (

        <div className="modal fade" id="addAttendanceModal">

            <div className="modal-dialog">

                <div className="modal-content">

                    <div className="modal-header">

                        <h5>Add Attendance</h5>

                        <button
                            className="btn btn-primary"
                            data-bs-toggle="modal"
                            data-bs-target="#addAttendanceModal"
                        >
                            Add Attendance
                        </button>

                    </div>

                    <div className="modal-body">

                        <select
                            className="form-select mb-2"
                            name="worker_id"
                            value={form.worker_id}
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

                        <input
                            type="date"
                            className="form-control mb-2"
                            name="attendance_date"
                            value={form.attendance_date}
                            onChange={handleChange}
                        />

                        <input
                            type="time"
                            className="form-control mb-2"
                            name="check_in"
                            value={form.check_in}
                            onChange={handleChange}
                        />

                        <input
                            type="time"
                            className="form-control mb-2"
                            name="check_out"
                            value={form.check_out}
                            onChange={handleChange}
                        />

                        <select
                            className="form-select mb-2"
                            name="status"
                            value={form.status}
                            onChange={handleChange}
                        >
                            <option>Present</option>
                            <option>Absent</option>
                            <option>Half Day</option>
                            <option>Leave</option>
                        </select>

                        <textarea
                            className="form-control"
                            rows="3"
                            name="remarks"
                            value={form.remarks}
                            onChange={handleChange}
                            placeholder="Remarks"
                        />

                    </div>

                    <div className="modal-footer">

                        <button
                            className="btn btn-secondary"
                            data-bs-dismiss="modal"
                        >
                            Close
                        </button>

                        <button
                            className="btn btn-primary"
                            onClick={saveAttendance}
                        >
                            Save
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );
}