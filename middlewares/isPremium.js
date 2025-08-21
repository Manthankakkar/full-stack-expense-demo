module.exports = function isPremium(req, res, next) {
  try {
    // assumes req.existing is set by your auth middleware
    if (!req.existing?.isPremium) {
      return res.status(401).json({ message: 'Unauthorized: premium users only' });
    }
    next();
  } catch (e) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
}
