const jwt = require('jsonwebtoken');
require('dotenv').config();

// Middleware JWT: verify token va gan thong tin user
const auth = (req, res, next) => {
    if (req.headers.authorization && req.headers.authorization.split(' ')[1]) {
        const token = req.headers.authorization.split(' ')[1];
        try {
            const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
            // Chi lay thong tin can thiet cho cac handler
            req.user = { email: decoded.email, name: decoded.name };
            next();
        } catch (error) {
            return res.status(401).json({ EC: 1, EM: "Token hết hạn/không hợp lệ" });
        }
    } else {
        return res.status(401).json({ EC: 1, EM: "Chưa truyền Token" });
    }
}

module.exports = auth;
module.exports = auth;