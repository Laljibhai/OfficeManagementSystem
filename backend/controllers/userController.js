const pool = require("../config/db");
// ============================
// Get All Users
// ============================
exports.getUsers = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                u.user_id,
                u.full_name,
                u.email,
                u.mobile,
                r.role_name,
                u.is_active
            FROM users u
            JOIN roles r
            ON u.role_id = r.role_id
            ORDER BY u.user_id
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
// ============================
// Get User By ID
// ============================
exports.getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            "SELECT * FROM users WHERE user_id = $1",
            [id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};
// ============================
// Delete User
// ============================
exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query(
            "DELETE FROM users WHERE user_id = $1",
            [id]
        );
        res.json({
            success: true,
            message: "User deleted successfully"
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};
// ============================
// Add User
// ============================
exports.addUser = async (req, res) => {
    try {
        const bcrypt = require("bcrypt");
        const {
            role_id,
            full_name,
            email,
            mobile,
            password
        } = req.body;
        // Check existing email
        const checkUser = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );
        if (checkUser.rows.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        }
        // Encrypt password
        const password_hash = await bcrypt.hash(password, 10);
        // Insert user
        const result = await pool.query(
            `INSERT INTO users
            (role_id, full_name, email, mobile, password_hash)
            VALUES ($1,$2,$3,$4,$5)
            RETURNING user_id, role_id, full_name, email, mobile, is_active`,
            [
                role_id,
                full_name,
                email,
                mobile,
                password_hash
            ]
        );
        res.status(201).json({
            success: true,
            message: "User added successfully",
            user: result.rows[0]
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};
// ============================
// Update User
// ============================
exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            role_id,
            full_name,
            email,
            mobile
        } = req.body;
        const result = await pool.query(
            `UPDATE users
             SET role_id=$1,
                 full_name=$2,
                 email=$3,
                 mobile=$4
             WHERE user_id=$5
             RETURNING *`,
            [
                role_id,
                full_name,
                email,
                mobile,
                id
            ]
        );
        res.json({
            success: true,
            message: "User updated successfully",
            user: result.rows[0]
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};