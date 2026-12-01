import { Router } from "express"
import {
  CreatePlant,
  GetAllPlants,
  GetPlant,
  UpdatePlant,
  DeletePlant,
  SearchPlants, 
  uploadPlantImage,  // ← add this
} from "../controllers/plant.controller";
import { authenticateUser } from "../middleware/auth";
import { upload } from "../middleware/uploads"

export const router = Router();

// Public
router.get("/plants", GetAllPlants);
router.get("/plant/:id", GetPlant);
router.get("/plants/search", SearchPlants);

// Protected
router.post("/plant", CreatePlant);
router.put("/plant/:id", authenticateUser, UpdatePlant);
router.delete("/plant/:id", DeletePlant); // temporarily without auth for testing
router.post(
  "/upload-plant-image",
  authenticateUser,
  upload.single("plantImage"),
  uploadPlantImage
);