import { Router } from "express";
import { createUser, loginUser, uploadProfileImage, } from "../controllers/user.controller";
import { upload } from "../middleware/uploads";

export const router = Router();

router.post("/register", createUser);
router.post("/login", loginUser);
router.post("/upload-profile", upload.single("profileImage"), uploadProfileImage);


