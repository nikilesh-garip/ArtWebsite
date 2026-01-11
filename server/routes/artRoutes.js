const express = require("express");
const router = express.Router();

const { protect, adminOnly } = require("../middleware/authMiddleware");
const artController = require("../controllers/artController");

// public
router.get("/", artController.getAllArts);

// admin
router.post("/", protect, adminOnly, artController.createArt);

module.exports = router;
