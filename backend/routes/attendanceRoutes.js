console.log("Attendance Routes Loaded");
const express = require("express");
const router = express.Router();
// const verifyToken = require("../middleware/authMiddleware");
const { verifyToken } = require("../middleware/authMiddleware");

const {
    getAttendance,
    getAttendanceById,
    addAttendance,
    updateAttendance,
    deleteAttendance,
} = require("../controllers/attendanceController");

router.get("/", verifyToken, getAttendance);
router.get("/:id", verifyToken, getAttendanceById);
router.post("/", verifyToken, addAttendance);
router.put("/:id", verifyToken, updateAttendance);
router.delete("/:id", verifyToken, deleteAttendance);

module.exports = router;