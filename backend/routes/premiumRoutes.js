// routes/premiumRoutes.js
const express = require("express");
const router = express.Router();
const { leaderboard } = require("../controllers/premiumController");
const authmiddleware = require("../middlewares/authmiddleware");
const premiumMiddleware = require("../middlewares/premiumMiddleware");

router.get("/leaderboard", authmiddleware, premiumMiddleware, leaderboard);

module.exports = router;
