// function ProjectStatusChart() {
//     return (
//         <div className="card shadow mt-4">

//             <div className="card-body">

//                 <h5>Project Status Chart</h5>

//                 <p>Coming Soon...</p>

//             </div>

//         </div>
//     );
// }

// export default ProjectStatusChart;

import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

// const data = [
//     { name: "Completed", value: 10 },
//     { name: "Running", value: 5 },
//     { name: "Pending", value: 2 }
// ];

const COLORS = ["#28a745", "#007bff", "#ffc107"];

function ProjectStatusChart({ data }) {
    return (
        <div className="card shadow mt-4">
            <div className="card-body">

                <h5>Project Status</h5>

                <PieChart width={900} height={350}>

                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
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



export default ProjectStatusChart;