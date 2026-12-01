"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticateUser = void 0;
const user_model_1 = require("../data/models/user.model");
const helper_1 = require("../helper");
const authenticateUser = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No JWT provided" });
    }
    const token = authHeader.split(" ")[1];
    let decoded;
    try {
        decoded = (0, helper_1.VerifyToken)(token);
    }
    catch (error) {
        return res.status(401).json({ message: "Invalid JWT" });
    }
    if (typeof decoded === "string" || !decoded.id) {
        return res.status(401).json({ message: "Invalid JWT payload" });
    }
    try {
        const user = await user_model_1.Users.findById(decoded.id);
        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }
        res.locals.user = user;
        next();
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error" });
    }
};
exports.authenticateUser = authenticateUser;
//# sourceMappingURL=auth.js.map