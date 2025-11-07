const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
    let token;
    // Check if token is sent in headers
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        try {
            // Extract token from "Bearer <token>"
            token = req.headers.authorization.split(" ")[1];
            // Verify token
            const decode = jwt.verify(token, process.env.JWT_SECRET);
            // Attach user to request (without password)
            req.user = await User.findById(decode.id).select("-password");
            next();
        } catch (error) {
            console.error(error);
            res.status(401).json({ message: "Not authorized, token failed" });
        }
    }
    if (!token) {
      return res.status(401).json({ message: "Not authorized, no token" });
    }
};
module.exports = protect;
