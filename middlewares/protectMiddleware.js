const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies.token; 

    if (!token) {
      return res.status(401).json({ msg: "Unauthorized. No token provided." });
    }

    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    
    req.user = decoded;

    next(); 
  } catch (error) {
    return res.status(401).json({ msg: "Invalid token." });
  }
};

module.exports = authMiddleware;
