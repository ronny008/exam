// Simple auth middleware - extracts userId from x-user-id header or userId field in body
// In production, use JWT tokens instead
const auth = (req, res, next) => {
  const userId = req.headers['x-user-id'] || req.body?.userId;
  if (!userId) {
    return res.status(401).json({ error: 'userId required (set x-user-id header or userId in body)' });
  }
  req.userId = userId;
  next();
};

module.exports = auth;
