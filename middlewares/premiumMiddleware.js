// middlewares/premiumMiddleware.js
const User = require("../models/user");

module.exports = async (req, res, next) => {
  try {
    // Use req.existing set by authMiddleware
    const userId = req.existing.id;

    // Fetch user from DB
    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Check if user is premium
    if (!user.isPremium) {
      return res.status(403).json({ error: "Access denied: Premium users only" });
    }

    // Attach full user object to req.user for later use
    req.user = user;

    next();
  } catch (err) {
    console.error("Premium middleware error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
