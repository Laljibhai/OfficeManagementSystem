const pool = require("../config/db");
// =============================
// Get All Projects
// =============================
exports.getProjects = async (req, res) => {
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
                p.status
            FROM projects p
            JOIN clients c
            ON p.client_id = c.client_id
            ORDER BY p.project_id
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
// =============================
// Add Project
// =============================
exports.addProject = async (req, res) => {
    try {
        const {
            client_id,
            project_name,
            project_type,
            location,
            start_date,
            end_date,
            estimated_cost,
            status,
            description
        } = req.body;
        const result = await pool.query(
            `INSERT INTO projects
            (
                client_id,
                project_name,
                project_type,
                location,
                start_date,
                end_date,
                estimated_cost,
                status,
                description
            )
            VALUES
            ($1,$2,$3,$4,$5,$6,$7,$8,$9)
            RETURNING *`,
            [
                client_id,
                project_name,
                project_type || null,
                location || null,
                start_date || null,
                end_date || null,
                estimated_cost || null,
                status || "Pending",
                description || null
            ]
        );
        res.status(201).json({
            success: true,
            project: result.rows[0]
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};
// =============================
// Get Project By ID
// =============================
exports.getProjectById = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            `SELECT * FROM projects WHERE project_id=$1`,
            [id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Project Not Found"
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
// =============================
// Update Project
// =============================
exports.updateProject = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            client_id,
            project_name,
            project_type,
            location,
            start_date,
            end_date,
            estimated_cost,
            status,
            description
        } = req.body;
        await pool.query(
            `UPDATE projects SET
                client_id=$1,
                project_name=$2,
                project_type=$3,
                location=$4,
                start_date=$5,
                end_date=$6,
                estimated_cost=$7,
                status=$8,
                description=$9
            WHERE project_id=$10`,
            [
                client_id,
                project_name,
                project_type || null,
                location || null,
                start_date || null,
                end_date || null,
                estimated_cost || null,
                status,
                description || null,
                id
            ]
        );
        res.json({
            success: true,
            message: "Project Updated Successfully"
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};
// =============================
// Delete Project
// =============================
exports.deleteProject = async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query(
            "DELETE FROM projects WHERE project_id = $1",
            [id]
        );
        res.json({
            success: true,
            message: "Project Deleted Successfully"
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};