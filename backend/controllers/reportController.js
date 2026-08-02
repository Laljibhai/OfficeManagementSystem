const pool = require("../config/db");

const attendanceReport = async (req, res) => {
    try {

        const result = await pool.query(`
            SELECT
                a.attendance_id,
                a.attendance_date,
                w.full_name,
                a.check_in,
                a.check_out,
                a.status,
                a.remarks
            FROM attendance a
            LEFT JOIN workers w
            ON a.worker_id = w.worker_id
            ORDER BY a.attendance_date DESC
        `);

        res.json(result.rows);

    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: err.message
        });
    }
};

const workerReport = async (req, res) => {
    try {

        const result = await pool.query(`
            SELECT
                 worker_id,
                full_name,
                mobile,
                email,
                department,
                designation,
                joining_date,
                city,
                state,
                salary,
                is_active
            FROM workers
            ORDER BY full_name ASC
        `);

        res.json(result.rows);

    } catch (err) {
        console.log(err);

        res.status(500).json({
            message: err.message
        });
    }
};

const projectReport = async (req, res) => {
    try {

        const result = await pool.query(`
            SELECT
                p.project_id,
                p.project_name,
                c.client_name,
                p.project_type,
                p.location,
                p.start_date,
                p.end_date,
                p.estimated_cost,
                p.status,
                p.description
            FROM projects p
            LEFT JOIN clients c
                ON p.client_id = c.client_id
            ORDER BY p.project_name ASC
        `);

        res.json(result.rows);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: err.message
        });

    }
};

const taskReport = async (req, res) => {
    try {

        const result = await pool.query(`
            SELECT
                t.task_id,
                t.task_title,
                p.project_name,
                w.full_name,
                t.priority,
                t.status,
                t.start_date,
                t.due_date,
                t.completed_date,
                t.estimated_hours,
                t.actual_hours,
                t.progress
            FROM tasks t
            LEFT JOIN projects p
                ON t.project_id = p.project_id
            LEFT JOIN workers w
                ON t.assigned_to = w.worker_id
            ORDER BY t.task_id DESC
        `);

        res.json(result.rows);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: err.message
        });

    }
};

module.exports = {
    attendanceReport,
    workerReport,
    projectReport,
    taskReport
};