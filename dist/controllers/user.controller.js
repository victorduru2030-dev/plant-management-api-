"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadProfileImage = exports.loginUser = exports.createUser = void 0;
const user_model_1 = require("../data/models/user.model");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const createToken = (id) => {
    return jsonwebtoken_1.default.sign({ id }, process.env.JWT_SECRET || "mysecretkey", {
        expiresIn: "7d",
    });
};
const createUser = async (req, res) => {
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const userData = req.body;
    if (!passwordPattern.test(userData.password) ||
        !emailPattern.test(userData.email)) {
        return res.status(400).json({
            message: "Invalid email or password requirements not met.",
        });
    }
    try {
        const { password, name, email } = userData;
        const hashedPassword = await bcrypt_1.default.hash(password, 12);
        const user = await user_model_1.Users.createUser({
            name,
            email,
            password: hashedPassword,
        });
        const token = createToken(user._id.toString());
        return res.status(201).json({
            message: "Account created successfully",
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    }
    catch (error) {
        return res.status(400).json({
            data: null,
            message: "Error creating account",
        });
    }
};
exports.createUser = createUser;
const loginUser = async (req, res) => {
    const userData = req.body;
    try {
        const user = await user_model_1.Users.findOne({ email: userData.email });
        if (!user) {
            return res
                .status(401)
                .json({ data: null, message: "Invalid email or password" });
        }
        const passwordMatches = await bcrypt_1.default.compare(userData.password, user.password);
        if (!passwordMatches) {
            return res
                .status(401)
                .json({ data: null, message: "Invalid email or password" });
        }
        const token = createToken(user._id.toString());
        return res.status(200).json({
            message: "Login successful",
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            data: null,
            message: "Server Error",
        });
    }
};
exports.loginUser = loginUser;
const uploadProfileImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "No profile image uploaded",
                data: null,
            });
        }
        res.status(200).json({
            message: "Profile image uploaded successfully",
            data: {
                originalName: req.file.originalname,
                filename: req.file.filename,
                path: req.file.path,
                size: req.file.size,
                mimetype: req.file.mimetype,
            },
        });
    }
    catch (error) {
        res.status(400).json({
            message: "Error uploading profile image",
            data: null,
        });
    }
};
exports.uploadProfileImage = uploadProfileImage;
//# sourceMappingURL=user.controller.js.map