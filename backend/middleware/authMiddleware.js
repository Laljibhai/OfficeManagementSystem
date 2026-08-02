const jwt = require("jsonwebtoken");
exports.verifyToken = (req, res, next) => {
    console.log("Headers:", req.headers);
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({
            success: false,
            message: "Access Denied. No Token Provided."
        });
    }
    const token = authHeader.split(" ")[1];
    console.log("Token:", token);
    console.log("Secret:", process.env.JWT_SECRET);
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log("Decoded:", decoded);
        req.user = decoded;
        next();
    } catch (err) {
        console.log("JWT ERROR:", err);
        return res.status(401).json({
            success: false,
            message: "Invalid Token"
        });
    }
};