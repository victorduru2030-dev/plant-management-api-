"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const plant_controller_1 = require("../controllers/plant.controller");
const auth_1 = require("../middleware/auth");
const uploads_1 = require("../middleware/uploads");
exports.router = (0, express_1.Router)();
// Public
exports.router.get("/plants", plant_controller_1.GetAllPlants);
exports.router.get("/plant/:id", plant_controller_1.GetPlant);
exports.router.get("/plants/search", plant_controller_1.SearchPlants);
// Protected
exports.router.post("/plant", plant_controller_1.CreatePlant);
exports.router.put("/plant/:id", auth_1.authenticateUser, plant_controller_1.UpdatePlant);
exports.router.delete("/plant/:id", plant_controller_1.DeletePlant); // temporarily without auth for testing
exports.router.post("/upload-plant-image", auth_1.authenticateUser, uploads_1.upload.single("plantImage"), plant_controller_1.uploadPlantImage);
//# sourceMappingURL=plant.router.js.map