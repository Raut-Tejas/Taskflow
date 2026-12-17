const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    const authorization = req.headers.authorization;
    const match = typeof authorization === "string"
        ? authorization.match(/^Bearer\s+(\S+)$/i)
        : null;

    if (!match) {
        return res.status(401).json({
            success: false,
            message: "Invalid or missing authentication token"
        });
    }

    if (!process.env.JWT_SECRET) {
        return res.status(500).json({
            success: false,
            message: "Authentication is not configured"
        });
    }

    try {
        const decoded = jwt.verify(match[1], process.env.JWT_SECRET);

        if (!decoded || typeof decoded !== "object" || typeof decoded.userId !== "string") {
            return res.status(401).json({
                success: false,
                message: "Invalid or missing authentication token"
            });
        }

        req.user = decoded.userId;
        return next();
    } catch {
        return res.status(401).json({
            success: false,
            message: "Invalid or missing authentication token"
        });
    }
};

module.exports = authMiddleware;
