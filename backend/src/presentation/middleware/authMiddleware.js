function authorize(requiredRoles) {
  return (req, res, next) => {
    const userRole = req.headers.userrole; // lowercase header key
    if (!requiredRoles.includes(userRole)) {
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  };
}


module.exports = authorize;
