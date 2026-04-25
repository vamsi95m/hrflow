const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

const tenantMiddleware = (req, res, next) => {
  const tenantId = req.user.tenant_id;
  if (!tenantId) {
    return res.status(403).json({ error: 'Tenant ID not found in token' });
  }
  req.tenant_id = tenantId;
  next();
};

module.exports = { authenticateToken, tenantMiddleware };
