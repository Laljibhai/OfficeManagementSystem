const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");
const clientController = require("../controllers/clientController");
// Get All Clients
router.get("/", verifyToken, clientController.getClients);
// Add Client
router.post("/", verifyToken, clientController.addClient);
router.get("/:id", verifyToken, clientController.getClientById);
// Update Client
router.put("/:id", verifyToken, clientController.updateClient);
// Delete Client
router.delete("/:id", verifyToken, clientController.deleteClient);
module.exports = router;