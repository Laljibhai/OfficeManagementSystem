// <AddAttendanceModal refresh={loadAttendance} />
// <EditAttendanceModal
//     attendance={selectedAttendance}
//     refresh={loadAttendance}
// />


export default function EditAttendanceModal() {
    return (
        <div
            className="modal fade"
            id="editAttendanceModal"
            tabIndex="-1"
        >
            <div className="modal-dialog">
                <div className="modal-content">

                    <div className="modal-header">
                        <h5>Edit Attendance</h5>

                        <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                        ></button>
                    </div>

                    <div className="modal-body">
                        <p>Edit Attendance Module Coming Soon...</p>
                    </div>

                    <div className="modal-footer">
                        <button
                            className="btn btn-secondary"
                            data-bs-dismiss="modal"
                        >
                            Close
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}