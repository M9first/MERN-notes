// Create Login Route

const express = require("express");
const router = express.Router();

const {
    login
} = require("../controllers/authController");

// Authentication route
router.post(
    "/login",
    login
);

router.post(
     "/login",
     login
);
module.exports = router;