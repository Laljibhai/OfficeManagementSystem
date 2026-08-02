const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");
const projectController = require("../controllers/projectController");
// router.get("/test", (req, res) => {
//     res.send("Projects Route Working");
// });
router.get("/", verifyToken, projectController.getProjects);
router.post("/", verifyToken, projectController.addProject);
router.get("/:id", verifyToken, projectController.getProjectById);
router.put("/:id", verifyToken, projectController.updateProject);
router.delete("/:id", verifyToken, projectController.deleteProject);
module.exports = router;    