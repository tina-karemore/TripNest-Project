const express = require("express");
const router = express.Router();

const chatController = require("../controllers/chatController");
const intent = await classifyIntent(question);

router.post("/", chatController.sendMessage);

module.exports = router;