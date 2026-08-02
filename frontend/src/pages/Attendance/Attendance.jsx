// function Attendance() {
//     return (
//         <div className="container mt-4">
//             <h2>Attendance Management</h2>
//             <hr />
//             <p>Attendance Module is under development...</p>
//         </div>
//     );
// }

// export default Attendance;

import { useEffect, useState } from "react";
import api from "../../services/api";
import AddAttendanceModal from "../../components/Attendance/AddAttendanceModal";
import EditAttendanceModal from "../../components/Attendance/EditAttendanceModal";

export default function Attendance() {

    const [attendance, setAttendance] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedAttendance, setSelectedAttendance] = useState(null);
    

    const token = localStorage.getItem("token");

    const loadAttendance = async () => {
        try {

            const res = await api.get("/attendance", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            console.log("Attendance API:", res.data);

            if (Array.isArray(res.data)) {
                setAttendance(res.data);
            } else if (res.data.attendance) {
                setAttendance(res.data.attendance);
            } else {
                setAttendance([]);
            }

        } catch (err) {
            console.error("Attendance Error:", err.response?.data || err);
        }
    };

    useEffect(() => {
        loadAttendance();
    }, []);

    const deleteAttendance = async (id) => {

        if (!window.confirm("Delete this attendance?")) return;

        try {

            await api.delete(`/attendance/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            loadAttendance();

        } catch (err) {
            console.log(err);
        }
    };

    // const filtered = attendance.filter(a =>
    //     a.worker_name?.toLowerCase().includes(search.toLowerCase()) ||
    //     a.status?.toLowerCase().includes(search.toLowerCase())
    // );
    const filtered = Array.isArray(attendance)
        ? attendance.filter(a =>
            a.full_name?.toLowerCase().includes(search.toLowerCase()) ||
            a.status?.toLowerCase().includes(search.toLowerCase())
        )
        : [];
    return (

        <div className="container-fluid mt-4">

            <div className="d-flex justify-content-between mb-3">

                <h3>Attendance Management</h3>

                <button
                    className="btn btn-primary"
                    data-bs-toggle="modal"
                    data-bs-target="#addAttendanceModal"
                >
                    Add Attendance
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
                        <th>Worker</th>
                        <th>Date</th>
                        <th>Check In</th>
                        <th>Check Out</th>
                        <th>Status</th>
                        <th>Remarks</th>
                        <th>Action</th>
                    </tr>

                </thead>

                <tbody>

                    {filtered.map(item => (

                        <tr key={item.attendance_id}>

                            <td>{item.attendance_id}</td>
                            <td>{item.full_name}</td>
                            <td>{item.attendance_date?.substring(0, 10)}</td>
                            <td>{item.check_in}</td>
                            <td>{item.check_out}</td>
                            <td>{item.status}</td>
                            <td>{item.remarks}</td>

                            <td>

                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    data-bs-toggle="modal"
                                    data-bs-target="#editAttendanceModal"
                                    onClick={() => setSelectedAttendance(item)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => deleteAttendance(item.attendance_id)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

            <AddAttendanceModal refresh={loadAttendance} />

            <EditAttendanceModal
                attendance={selectedAttendance}
                refresh={loadAttendance}
            />

        </div>

    );
}