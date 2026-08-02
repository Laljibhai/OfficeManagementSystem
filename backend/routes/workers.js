const express = require("express");
const router = express.Router();
const workerController = require("../controllers/workerController");
const { verifyToken } = require("../middleware/authMiddleware");
// Get All Workers
router.get("/", verifyToken, workerController.getWorkers);
// Add Worker
router.post("/", verifyToken, workerController.addWorker);
// Get Worker By ID
router.get("/:id", verifyToken, workerController.getWorkerById);
// Update Worker
router.put("/:id", verifyToken, workerController.updateWorker);
// Delete Worker
router.delete("/:id", verifyToken, workerController.deleteWorker);
module.exports = router;