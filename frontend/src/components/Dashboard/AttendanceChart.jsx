import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";

function AttendanceChart({ data }) {
    return (
        <div className="card shadow mt-4">
            <div className="card-body">

                <h5>Monthly Attendance</h5>

                <ResponsiveContainer width="100%" height={320}>

                    <BarChart data={data}>

                        <CartesianGrid strokeDasharray="3 3" />

                        <XAxis dataKey="month" />

                        <YAxis />

                        <Tooltip />

                        <Bar
                            dataKey="count"
                            fill="#0d6efd"
                            radius={[6, 6, 0, 0]}
                        />

                    </BarChart>

                    

                </ResponsiveContainer>

                

            </div>
        </div>
    
        
        
    );
}

export default AttendanceChart;