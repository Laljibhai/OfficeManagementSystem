const pool = require("../config/db");

// ==============================
// Get All Tasks
// ==============================
exports.getTasks = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                t.*,
                p.project_name,
                w.full_name AS worker_name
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
            success: false,
            message: err.message
        });
    }
};

// ==============================
// Get Task By ID
// ==============================
exports.getTaskById = async (req, res) => {
    try {

        const { id } = req.params;

        const result = await pool.query(
            "SELECT * FROM tasks WHERE task_id=$1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.json(result.rows[0]);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
};

// ==============================
// Add Task
// ==============================
exports.addTask = async (req, res) => {

    try {

        const {
            project_id,
            assigned_to,
            task_title,
            task_description,
            priority,
            status,
            start_date,
            due_date,
            completed_date,
            estimated_hours,
            actual_hours,
            progress
        } = req.body;

        const result = await pool.query(
            `
INSERT INTO tasks
(
    project_id,
    assigned_to,
    task_title,
    task_description,
    priority,
    status,
    start_date,
    due_date,
    completed_date,
    estimated_hours,
    actual_hours,
    progress
)

VALUES
(
    $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12
)

RETURNING *
`,
            [
                project_id,
                assigned_to,
                task_title,
                task_description,
                priority,
                status,
                start_date || null,
                due_date || null,
                completed_date || null,
                estimated_hours || null,
                actual_hours || null,
                progress || 0
            ]
        );

        res.status(201).json({

            success: true,
            message: "Task Added Successfully",
            task: result.rows[0]

        });

    } catch (err) {

        console.error(err);

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};

// ==============================
// Update Task
// ==============================
exports.updateTask = async (req, res) => {

    try {

        const { id } = req.params;

        const {

            project_id,
            assigned_to,
            task_title,
            task_description,
            priority,
            status,
            start_date,
            due_date,
            completed_date,
            estimated_hours,
            actual_hours,
            progress

        } = req.body;

        const result = await pool.query(

            `
            UPDATE tasks

            SET

                project_id=$1,
                assigned_to=$2,
                task_title=$3,
                task_description=$4,
                priority=$5,
                status=$6,
                start_date=$7,
                due_date=$8,
                completed_date=$9,
                estimated_hours=$10,
                actual_hours=$11,
                progress=$12,
                updated_at=NOW()

            WHERE task_id=$13

            RETURNING *

            `,

            [
                project_id,
                assigned_to,
                task_title,
                task_description,
                priority,
                status,
                start_date || null,
                due_date || null,
                completed_date || null,
                estimated_hours || null,
                actual_hours || null,
                progress || 0,
                id
            ]

        );

        res.json({

            success: true,
            message: "Task Updated Successfully",
            task: result.rows[0]

        });

    } catch (err) {

        console.error(err);

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};

// ==============================
// Delete Task
// ==============================
exports.deleteTask = async (req, res) => {

    try {

        const { id } = req.params;

        await pool.query(
            "DELETE FROM tasks WHERE task_id=$1",
            [id]
        );

        res.json({

            success: true,
            message: "Task Deleted Successfully"

        });

    } catch (err) {

        console.error(err);

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};