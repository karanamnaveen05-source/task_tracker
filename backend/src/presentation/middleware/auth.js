const jwt = require('jsonwebtoken');

function authenticateJWT(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ status: 401, code: "UNAUTHORIZED", message: "Token missing" });

  jwt.verify(token, 'supersecret', (err, user) => {
    if (err) return res.status(403).json({ status: 403, code: "INVALID_TOKEN", message: "Invalid token" });
    req.user = user;
    next();
  });
}

module.exports = { authenticateJWT };
