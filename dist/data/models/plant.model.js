"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Plants = void 0;
const mongoose_1 = require("mongoose");
const plant_schema_1 = require("../schemas/plant.schema");
plant_schema_1.PlantSchema.statics.createPlant = async function (payload) {
    return this.create(payload);
};
plant_schema_1.PlantSchema.statics.getAllPlants = async function () {
    return this.find();
};
plant_schema_1.PlantSchema.statics.findById = async function (id) {
    return this.findOne({ _id: id });
};
exports.Plants = (0, mongoose_1.model)("Plant", plant_schema_1.PlantSchema);
//# sourceMappingURL=plant.model.js.map