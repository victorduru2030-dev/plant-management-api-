"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlantSchema = void 0;
const mongoose_1 = require("mongoose");
exports.PlantSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: [true, "Please provide the plant name"],
        min: [2, "Name should be at least 2 characters"],
        max: [50, "Name should not exceed 50 characters"],
    },
    scientificName: {
        type: String,
        required: true,
    },
    family: {
        type: String,
        required: true,
    },
    height: { type: Number, required: true },
    width: { type: Number, required: true },
    waterNeeds: {
        type: String,
        required: true,
        enum: ["low", "medium", "high"],
    },
    sunlight: {
        type: String,
        required: true,
        enum: ["full sun", "partial shade", "full shade"],
    },
    soilType: {
        type: String,
        required: true,
    },
    isIndoor: { type: Boolean, default: false },
    isEdible: { type: Boolean, default: false },
    isToxic: { type: Boolean, default: false },
    flowering: { type: Boolean, default: false },
}, {
    timestamps: true,
});
//# sourceMappingURL=plant.schema.js.map