const pool = require("../config/db");

// ===============================
// Get All Attendance
// ===============================
const getAttendance = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                a.attendance_id,
                a.worker_id,
                w.full_name,
                a.attendance_date,
                a.check_in,
                a.check_out,
                a.status,
                a.remarks,
                a.created_at
            FROM attendance a
            LEFT JOIN workers w
                ON a.worker_id = w.worker_id
            ORDER BY a.attendance_date DESC, a.attendance_id DESC
        `);

        res.json(result.rows);

    } catch (err) {
        console.error("Attendance Error:", err);

        return res.status(500).json({
            success: false,
            error: err.message
        });
    }
};

// ===============================
// Get Attendance By ID
// ===============================
const getAttendanceById = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `SELECT * FROM attendance WHERE attendance_id=$1`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Attendance not found"
            });
        }

        res.json(result.rows[0]);

    } catch (err) {
        console.error(err.message);
        res.status(500).json({
            message: "Server Error"
        });
    }
};

// ===============================
// Add Attendance
// ===============================
const addAttendance = async (req, res) => {
    try {

        const {
            worker_id,
            attendance_date,
            check_in,
            check_out,
            status,
            remarks
        } = req.body;

        const result = await pool.query(
            `INSERT INTO attendance
            (
                worker_id,
                attendance_date,
                check_in,
                check_out,
                status,
                remarks
            )
            VALUES($1,$2,$3,$4,$5,$6)
            RETURNING *`,
            [
                worker_id,
                attendance_date,
                check_in || null,
                check_out || null,
                status,
                remarks
            ]
        );

        res.status(201).json(result.rows[0]);

    } catch (err) {

        console.error("Add Attendance Error:", err.message);

        res.status(500).json({
            message: err.message,
            detail: err.detail
        });

    }
};

// ===============================
// Update Attendance
// ===============================
const updateAttendance = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            worker_id,
            attendance_date,
            check_in,
            check_out,
            status,
            remarks
        } = req.body;

        const result = await pool.query(
            `UPDATE attendance
             SET
                worker_id=$1,
                attendance_date=$2,
                check_in=$3,
                check_out=$4,
                status=$5,
                remarks=$6
             WHERE attendance_id=$7
             RETURNING *`,
            [
                worker_id,
                attendance_date,
                check_in || null,
                check_out || null,
                status,
                remarks,
                id
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Attendance not found"
            });
        }

        res.json(result.rows[0]);

    } catch (err) {

        console.error("Update Attendance Error:", err.message);

        res.status(500).json({
            message: "Server Error"
        });

    }
};

// ===============================
// Delete Attendance
// ===============================
const deleteAttendance = async (req, res) => {

    try {

        const { id } = req.params;

        const result = await pool.query(
            `DELETE FROM attendance
             WHERE attendance_id=$1
             RETURNING *`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Attendance not found"
            });
        }

        res.json({
            message: "Attendance deleted successfully"
        });

    } catch (err) {

        console.error("Delete Attendance Error:", err.message);

        res.status(500).json({
            message: "Server Error"
        });

    }
};

module.exports = {
    getAttendance,
    getAttendanceById,
    addAttendance,
    updateAttendance,
    deleteAttendance
};