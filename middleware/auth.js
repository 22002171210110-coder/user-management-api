// Authentication Middleware
const authenticate = (req, res, next) => {
  const token = req.headers.authorization;
  
  // Simple token validation
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized - Missing token' });
  }
  
  if (token !== 'Bearer valid-token') {
    return res.status(403).json({ error: 'Forbidden - Invalid token' });
  }
  
  next();
};

module.exports = authenticate;
