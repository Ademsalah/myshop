const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config.js");

function verifyRole(requiredRole) {
  return (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    const token = authHeader.split(" ")[1];

    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      if (decoded.role !== requiredRole) {
        return res.status(403).json({ message: "Forbidden: Insufficient role" });
      }

      req.user = decoded; // Save the decoded user in request
      next();
    } catch (err) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }
  };
}

module.exports = verifyRole;
