const pool = require("../config/db");
// Get All Workers
exports.getWorkers = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM workers ORDER BY worker_id DESC"
        );
        res.json({
            success: true,
            workers: result.rows
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};
// Add Worker
exports.addWorker = async (req, res) => {
    try {
        const {
            full_name,
            department,
            designation,
            mobile,
            email,
            address,
            city,
            state,
            salary,
            joining_date
        } = req.body;
        const result = await pool.query(
            `INSERT INTO workers
            (full_name, department, designation, mobile, email, address, city, state, salary, joining_date)
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
            RETURNING *`,
            [
                full_name,
                department,
                designation,
                mobile,
                email,
                address,
                city,
                state,
                salary,
                joining_date
            ]
        );
        res.status(201).json({
            success: true,
            worker: result.rows[0]
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};
// Get Worker By ID
exports.getWorkerById = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            "SELECT * FROM workers WHERE worker_id = $1",
            [id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Worker not found"
            });
        }
        res.json({
            success: true,
            worker: result.rows[0]
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};
// Update Worker
exports.updateWorker = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            full_name,
            department,
            designation,
            mobile,
            email,
            address,
            city,
            state,
            salary,
            joining_date
        } = req.body;
        const result = await pool.query(
            `UPDATE workers
             SET full_name=$1,
                 department=$2,
                 designation=$3,
                 mobile=$4,
                 email=$5,
                 address=$6,
                 city=$7,
                 state=$8,
                 salary=$9,
                 joining_date=$10
             WHERE worker_id=$11
             RETURNING *`,
            [
                full_name,
                department,
                designation,
                mobile,
                email,
                address,
                city,
                state,
                salary,
                joining_date,
                id
            ]
        );
        res.json({
            success: true,
            worker: result.rows[0]
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};
// Delete Worker
exports.deleteWorker = async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query(
            "DELETE FROM workers WHERE worker_id=$1",
            [id]
        );
        res.json({
            success: true,
            message: "Worker deleted successfully."
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};