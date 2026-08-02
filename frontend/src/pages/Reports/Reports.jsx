// function Reports() {
//     return (
//         <div className="container-fluid p-4">
//             <h2>Reports</h2>
//             <hr />

//             <div className="alert alert-info">
//                 Reports Module Coming Soon...
//             </div>
//         </div>
//     );
// }

import { Link } from "react-router-dom";

function Reports() {
    return (
        <div className="container-fluid p-4">
            <h2 className="mb-4">Reports</h2>

            <div className="row">

                <div className="col-md-3 mb-3">
                    <div className="card shadow text-center">
                        <div className="card-body">
                            <h5>Attendance Report</h5>
                            <p>Daily Attendance</p>
                            <Link to="/reports/attendance" className="btn btn-primary">
                                Open
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card shadow text-center">
                        <div className="card-body">
                            <h5>Worker Report</h5>
                            <p>All Workers</p>
                            <Link to="/reports/workers" className="btn btn-success">
                                Open
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card shadow text-center">
                        <div className="card-body">
                            <h5>Project Report</h5>
                            <p>Projects Summary</p>
                            <Link to="/reports/projects" className="btn btn-warning">
                                Open
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card shadow text-center">
                        <div className="card-body">
                            <h5>Task Report</h5>
                            <p>Tasks Summary</p>
                            <Link to="/reports/tasks" className="btn btn-danger">
                                Open
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Reports;