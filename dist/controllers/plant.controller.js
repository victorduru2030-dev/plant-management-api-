"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadPlantImage = exports.SearchPlants = exports.DeletePlant = exports.UpdatePlant = exports.GetPlant = exports.GetAllPlants = exports.CreatePlant = void 0;
const plant_model_1 = require("../data/models/plant.model");
const CreatePlant = async (req, res) => {
    const payload = req.body;
    try {
        const plant = await plant_model_1.Plants.createPlant(payload);
        res.status(201).json({
            data: plant,
            status: "Plant created successfully",
        });
    }
    catch (error) {
        res.status(400).json({
            message: "error creating plant",
            data: null,
        });
    }
};
exports.CreatePlant = CreatePlant;
const GetAllPlants = async (_, res) => {
    try {
        const plants = await plant_model_1.Plants.getAllPlants();
        res.json({
            data: plants,
            status: "plants gotten successfully",
        });
    }
    catch (error) {
        res.status(400).json({
            message: "error getting plants",
            data: null,
        });
    }
};
exports.GetAllPlants = GetAllPlants;
const GetPlant = async (req, res) => {
    const { id } = req.params;
    try {
        const plant = await plant_model_1.Plants.findById(id);
        if (plant) {
            res.json({
                data: plant,
                status: "Plant found successfully",
            });
        }
        else {
            res.status(404).json({
                data: null,
                message: "No plant with that ID",
            });
        }
    }
    catch (error) {
        res.status(400).json({
            message: "error finding plant",
            data: null,
        });
    }
};
exports.GetPlant = GetPlant;
const UpdatePlant = async (req, res) => {
    try {
        const plant = await plant_model_1.Plants.updatePlant(req.params.id, req.body);
        if (plant) {
            res.json({
                data: plant,
                status: "Plant updated successfully",
            });
        }
        else {
            res.status(404).json({
                data: null,
                message: "No plant with that ID",
            });
        }
    }
    catch (error) {
        res.status(400).json({
            message: "error updating plant",
            data: null,
        });
    }
};
exports.UpdatePlant = UpdatePlant;
const DeletePlant = async (req, res) => {
    try {
        console.log("ID received:", req.params.id); // Check if ID is coming
        const plant = await plant_model_1.Plants.findByIdAndDelete(req.params.id);
        console.log("Deleted plant:", plant); // Check what was returned
        if (plant) {
            return res.json({
                data: plant,
                status: "Plant deleted successfully",
            });
        }
        else {
            return res.status(404).json({
                data: null,
                message: "No plant with that ID",
            });
        }
    }
    catch (error) {
        console.error("FULL ERROR:", error);
        return res.status(400).json({
            message: "error deleting plant",
            error: error.message, // send the real error to the response
            data: null,
        });
    }
};
exports.DeletePlant = DeletePlant;
// filter plants by request query parameters
const SearchPlants = async (req, res) => {
    const searchParams = req.query;
    try {
        const matchingPlants = await plant_model_1.Plants.find(searchParams);
        res.json(matchingPlants);
    }
    catch (error) {
        console.error(error);
        res.status(400).json({ message: "Failed to search plants" });
    }
};
exports.SearchPlants = SearchPlants;
const uploadPlantImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "No plant image uploaded",
                data: null,
            });
        }
        const imageUrl = `http://localhost:3000/uploads/${req.file.filename}`;
        res.status(200).json({
            message: "Plant image uploaded successfully",
            data: {
                originalName: req.file.originalname,
                filename: req.file.filename,
                path: req.file.path,
                url: imageUrl,
                size: req.file.size,
                mimetype: req.file.mimetype,
            },
        });
    }
    catch (error) {
        res.status(400).json({
            message: "Error uploading plant image",
            data: null,
        });
    }
};
exports.uploadPlantImage = uploadPlantImage;
//# sourceMappingURL=plant.controller.js.map