const express = require("express");
const router = express.Router();
const PushController = require("../src/controllers/push/pushController");
const authMiddleware = require("../src/middleware/authMiddleware");

router.post("/broadcast", PushController.broadcast);
router.post("/single-user", PushController.sendToUser);

module.exports = router;
