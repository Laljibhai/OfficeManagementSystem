const pool = require("../config/db");

const getDashboard = async (req, res) => {
    try {
        const users = await pool.query("SELECT COUNT(*) FROM users");
        const clients = await pool.query("SELECT COUNT(*) FROM clients");
        const projects = await pool.query("SELECT COUNT(*) FROM projects");
        const workers = await pool.query("SELECT COUNT(*) FROM workers");
        const tasks = await pool.query("SELECT COUNT(*) FROM tasks");
        const attendance = await pool.query(
            "SELECT COUNT(*) FROM attendance WHERE attendance_date = CURRENT_DATE"
        );

        const projectStatus = await pool.query(`
    SELECT
        status,
        COUNT(*)::int AS count
    FROM projects
    GROUP BY status
    ORDER BY status
`);

        const taskStatus = await pool.query(`
    SELECT
        status,
        COUNT(*)::int AS count
    FROM tasks
    GROUP BY status
    ORDER BY status
`);

        const monthlyAttendance = await pool.query(`
    SELECT
        TO_CHAR(attendance_date, 'Mon') AS month,
        COUNT(*)::int AS count
    FROM attendance
    GROUP BY TO_CHAR(attendance_date, 'Mon'),
             EXTRACT(MONTH FROM attendance_date)
    ORDER BY EXTRACT(MONTH FROM attendance_date);
`);

        const recentProjects = await pool.query(`
    SELECT
        p.project_id,
        p.project_name,
        c.client_name,
        p.status,
        p.start_date
    FROM projects p
    LEFT JOIN clients c
        ON p.client_id = c.client_id
    ORDER BY p.created_at DESC
    LIMIT 5
`);

        const recentTasks = await pool.query(`
    SELECT
        t.task_id,
        t.task_title,
        w.full_name,
        t.priority,
        t.status,
        t.due_date
    FROM tasks t
    LEFT JOIN workers w
        ON t.assigned_to = w.worker_id
    ORDER BY t.created_at DESC
    LIMIT 5
`); 

const notifications = await pool.query(`
SELECT
    task_title,
    due_date,
    status
FROM tasks
WHERE due_date <= CURRENT_DATE + INTERVAL '3 day'
AND status <> 'Completed'
ORDER BY due_date
LIMIT 5
`);

        res.json({
            totalUsers: Number(users.rows[0].count),
            totalClients: Number(clients.rows[0].count),
            totalProjects: Number(projects.rows[0].count),
            totalWorkers: Number(workers.rows[0].count),
            totalTasks: Number(tasks.rows[0].count),
            todayAttendance: Number(attendance.rows[0].count),

            projectStatus: projectStatus.rows.map(item => ({
                name: item.status,
                value: Number(item.count)
            })),
            taskStatus: taskStatus.rows.map(item => ({
                name: item.status,
                value: Number(item.count)
            })),
            monthlyAttendance: monthlyAttendance.rows.map(item => ({
                month: item.month,
                count: Number(item.count)
            })),
            recentProjects: recentProjects.rows,
            recentTasks: recentTasks.rows,
            notifications: notifications.rows
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: err.message
        });
    }
};

module.exports = {
    getDashboard
};