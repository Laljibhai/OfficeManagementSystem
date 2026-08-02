const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
// Register User
exports.register = async (req, res) => {
    try {
        const {
            role_id,
            full_name,
            email,
            mobile,
            password
        } = req.body;
        // Check email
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
        // Encrypt Password
        const password_hash = await bcrypt.hash(password, 10);
        // Insert User
        const result = await pool.query(
            `INSERT INTO users
            (role_id, full_name, email, mobile, password_hash)
            VALUES ($1,$2,$3,$4,$5)
            RETURNING *`,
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
            message: "User Created Successfully",
            user: result.rows[0]
        });
    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
};
// Login User
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const result = await pool.query(
            "SELECT * FROM users WHERE email=$1",
            [email]
        );
        if (result.rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid Email"
            });
        }
        const user = result.rows[0];
        const match = await bcrypt.compare(
            password,
            user.password_hash
        );
        if (!match) {
            return res.status(401).json({
                success: false,
                message: "Invalid Password"
            });
        }
        const token = jwt.sign(
            {
                id: user.user_id,
                role: user.role_id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );
        res.json({
            success: true,
            token,
            user
        });
    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
};