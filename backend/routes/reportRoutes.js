const express = require("express");
const router = express.Router();

const { verifyToken } = require("../middleware/authMiddleware");

const {
    attendanceReport,
    workerReport,
    projectReport,
    taskReport
} = require("../controllers/reportController");

router.get(
    "/attendance",
    verifyToken,
    attendanceReport
);
router.get(
    "/workers",
    verifyToken,
    workerReport
);

router.get(
    "/projects",
    verifyToken,
    projectReport
);

router.get(
    "/tasks",
    verifyToken,
    taskReport
);
module.exports = router;