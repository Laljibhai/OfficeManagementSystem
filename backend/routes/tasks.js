const express = require("express");
const router = express.Router();

const {
    getTasks,
    getTaskById,
    addTask,
    updateTask,
    deleteTask
} = require("../controllers/tasksController");

const { verifyToken } = require("../middleware/authMiddleware");

// Get All Tasks
router.get("/", verifyToken, getTasks);

// Get Single Task
router.get("/:id", verifyToken, getTaskById);

// Add Task
router.post("/", verifyToken, addTask);

// Update Task
router.put("/:id", verifyToken, updateTask);

// Delete Task
router.delete("/:id", verifyToken, deleteTask);

module.exports = router;