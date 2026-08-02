function NotificationCard({ data }) {
    return (
        <div className="card shadow mt-4">

            <div className="card-body">

                <h5>🔔 Notifications</h5>

                {
                    data.length === 0 ? (

                        <p className="text-success">
                            No Notifications
                        </p>

                    ) : (

                        <ul className="list-group">

                            {
                                data.map((item, index) => (

                                    <li
                                        key={index}
                                        className="list-group-item d-flex justify-content-between align-items-center"
                                    >

                                        <div>

                                            <strong>
                                                {item.task_title}
                                            </strong>

                                            <br />

                                            <small className="text-muted">
                                                Due :
                                                {" "}
                                                {new Date(item.due_date)
                                                    .toLocaleDateString()}
                                            </small>

                                        </div>

                                        <span className="badge bg-danger">
                                            {item.status}
                                        </span>

                                    </li>

                                ))
                            }

                        </ul>

                    )
                }

            </div>

        </div>
    );
}

export default NotificationCard;