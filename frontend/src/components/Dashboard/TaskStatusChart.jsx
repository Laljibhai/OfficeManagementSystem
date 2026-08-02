import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#007bff", "#ffc107", "#28a745", "#dc3545"];

function TaskStatusChart({ data }) {
    return (
        <div className="card shadow mt-4">

            <div className="card-body">

                <h5>Task Status</h5>

                <PieChart width={700} height={350}>

                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        outerRadius={120}
                        dataKey="value"
                        nameKey="name"
                        label={({ name, value }) => `${name}: ${value}`}
                    >
                        {data.map((entry, index) => (
                            <Cell
                                key={index}
                                fill={COLORS[index % COLORS.length]}
                            />
                        ))}
                    </Pie>

                    <Tooltip />
                    <Legend />

                </PieChart>

            </div>

        </div>
    );
}

export default TaskStatusChart;