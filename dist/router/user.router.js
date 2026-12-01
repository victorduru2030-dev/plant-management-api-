"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const user_controller_1 = require("../controllers/user.controller");
const uploads_1 = require("../middleware/uploads");
exports.router = (0, express_1.Router)();
exports.router.post("/register", user_controller_1.createUser);
exports.router.post("/login", user_controller_1.loginUser);
exports.router.post("/upload-profile", uploads_1.upload.single("profileImage"), user_controller_1.uploadProfileImage);
//# sourceMappingURL=user.router.js.map