const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

router.get(
  "/dashboard",
  authMiddleware.protect,
  authMiddleware.adminOnly,
  (req, res) => {
    res.json({
      message: "Welcome Admin",
      admin: req.user.email,
    });
  }
);

module.exports = router;
