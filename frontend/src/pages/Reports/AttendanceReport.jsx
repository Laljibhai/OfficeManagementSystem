import { useEffect, useState } from "react";
import api from "../../services/api";

function AttendanceReport() {
    const [attendance, setAttendance] = useState([]);

    const token = localStorage.getItem("token");

    useEffect(() => {
        loadAttendanceReport();
    }, []);

    const loadAttendanceReport = async () => {
        try {
            const res = await api.get("/reports/attendance", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setAttendance(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="container-fluid p-4">
            <h2>Attendance Report</h2>
            <hr />

            <table className="table table-bordered table-striped">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Worker</th>
                        <th>Check In</th>
                        <th>Check Out</th>
                        <th>Status</th>
                        <th>Remarks</th>
                    </tr>
                </thead>

                <tbody>
                    {attendance.map((row) => (
                        <tr key={row.attendance_id}>
                            <td>{row.attendance_date}</td>
                            <td>{row.full_name}</td>
                            <td>{row.check_in}</td>
                            <td>{row.check_out}</td>
                            <td>{row.status}</td>
                            <td>{row.remarks}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default AttendanceReport;