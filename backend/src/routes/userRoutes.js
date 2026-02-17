const express = require("express");
const protect = require("../middleware/authMiddleware");
const { getProfile, updateProfile } = require("../controllers/userController");

const router = express.Router();

router.get("/me", protect, getProfile);
router.put("/me", protect, updateProfile);

module.exports = router;
