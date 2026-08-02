const pool = require("../config/db");
// =========================
// Get All Clients
// =========================
exports.getClients = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT *
            FROM clients
            ORDER BY client_id
        `);
        res.json(result.rows);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};
// =========================
// Add Client
// =========================
exports.addClient = async (req, res) => {
    try {
        const {
            client_name,
            company_name,
            mobile,
            email,
            address,
            city,
            state,
            country,
            pin_code,
            gst_number
        } = req.body;
        const result = await pool.query(
            `INSERT INTO clients
            (
                client_name,
                company_name,
                mobile,
                email,
                address,
                city,
                state,
                country,
                pin_code,
                gst_number
            )
            VALUES
            ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
            RETURNING *`,
            [
                client_name,
                company_name,
                mobile,
                email,
                address,
                city,
                state,
                country,
                pin_code,
                gst_number
            ]
        );
        res.status(201).json({
            success: true,
            message: "Client added successfully.",
            client: result.rows[0]
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};
// =========================
// Get Client By ID
// =========================
exports.getClientById = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            "SELECT * FROM clients WHERE client_id = $1",
            [id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Client not found."
            });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};
// =========================
// Update Client
// =========================
exports.updateClient = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            client_name,
            company_name,
            mobile,
            email,
            address,
            city,
            state,
            country,
            pin_code,
            gst_number
        } = req.body;
        const result = await pool.query(
            `UPDATE clients
             SET
                client_name=$1,
                company_name=$2,
                mobile=$3,
                email=$4,
                address=$5,
                city=$6,
                state=$7,
                country=$8,
                pin_code=$9,
                gst_number=$10
             WHERE client_id=$11
             RETURNING *`,
            [
                client_name,
                company_name,
                mobile,
                email,
                address,
                city,
                state,
                country,
                pin_code,
                gst_number,
                id
            ]
        );
        res.json({
            success: true,
            message: "Client updated successfully.",
            client: result.rows[0]
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};
// =========================
// Delete Client
// =========================
exports.deleteClient = async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query(
            "DELETE FROM clients WHERE client_id = $1",
            [id]
        );
        res.json({
            success: true,
            message: "Client deleted successfully."
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};