import { model } from "mongoose";
import { Plant, PlantModel } from "../../types";
import { PlantSchema } from "../schemas/plant.schema";

PlantSchema.statics.createPlant = async function (payload) {
  return this.create(payload);
};

PlantSchema.statics.getAllPlants = async function () {
  return this.find();
};

PlantSchema.statics.findById = async function (id: string) {
  return this.findOne({ _id: id });
};

PlantSchema.statics.updatePlant = async function (id: string, data) {
  return this.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};

PlantSchema.statics.deletePlant = async function (id: string) {
  return this.findByIdAndDelete(id);
};

export const Plants = model<Plant, PlantModel>("Plant", PlantSchema);
