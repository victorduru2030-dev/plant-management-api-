"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VerifyToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const createToken = (id) => {
    return jsonwebtoken_1.default.sign({ id }, process.env.JWT_SECRET || "mysecretkey", {
        expiresIn: "7d",
    });
};
const VerifyToken = (token) => {
    return jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET || "mysecretkey");
};
exports.VerifyToken = VerifyToken;
//# sourceMappingURL=helper.js.map