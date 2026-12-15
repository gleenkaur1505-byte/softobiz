const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      // Check whether user is logged in
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: "Authentication required"
        });
      }

      // Check user role
      if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({
          success: false,
          message: "You are not authorized to access this resource"
        });
      }

      next();

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  };
};

module.exports = roleMiddleware;