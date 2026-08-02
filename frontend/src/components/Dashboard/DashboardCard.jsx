function DashboardCard({
    title,
    value,
    icon,
    bgColor = "primary",
    textColor = "white",
    onClick
}) {

    return (

        <div className="col-lg-2 col-md-4 col-sm-6 mb-4">

            <div
                className={`card bg-${bgColor} text-${textColor} shadow border-0 h-100`}
                style={{
                    cursor: "pointer",
                    transition: "0.3s"
                }}
                onClick={onClick}
                onMouseEnter={(e) =>
                    e.currentTarget.style.transform = "translateY(-5px)"
                }
                onMouseLeave={(e) =>
                    e.currentTarget.style.transform = "translateY(0px)"
                }
            >

                <div className="card-body text-center">

                    <div className="mb-3">
                        {icon}
                    </div>

                    <h6>{title}</h6>

                    <h2>{value}</h2>

                </div>

            </div>

        </div>

    );

}

export default DashboardCard;