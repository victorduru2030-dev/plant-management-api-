import { Request, Response } from "express";
import { PlantParam } from "../types";
import { Plants } from "../data/models/plant.model";

export const CreatePlant = async (
  req: Request<any, any, PlantParam>,
  res: Response
) => {
  const payload = req.body;

  try {
    const plant = await Plants.createPlant(payload);
    res.status(201).json({
      data: plant,
      status: "Plant created successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: "error creating plant",
      data: null,
    });
  }
};

export const GetAllPlants = async (_: Request, res: Response) => {
  try {
    const plants = await Plants.getAllPlants();
    res.json({
      data: plants,
      status: "plants gotten successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: "error getting plants",
      data: null,
    });
  }
};

export const GetPlant = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const plant = await Plants.findById(id);

    if (plant) {
      res.json({
        data: plant,
        status: "Plant found successfully",
      });
    } else {
      res.status(404).json({
        data: null,
        message: "No plant with that ID",
      });
    }
  } catch (error) {
    res.status(400).json({
      message: "error finding plant",
      data: null,
    });
  }
};

export const UpdatePlant = async (req: Request, res: Response) => {
  try {
    const plant = await Plants.updatePlant(req.params.id as string, req.body);

    if (plant) {
      res.json({
        data: plant,
        status: "Plant updated successfully",
      });
    } else {
      res.status(404).json({
        data: null,
        message: "No plant with that ID",
      });
    }
  } catch (error) {
    res.status(400).json({
      message: "error updating plant",
      data: null,
    });
  }
};

export const DeletePlant = async (req: Request, res: Response) => {
  try {
    console.log("ID received:", req.params.id); // Check if ID is coming

    const plant = await Plants.findByIdAndDelete(req.params.id);

    console.log("Deleted plant:", plant); // Check what was returned

    if (plant) {
      return res.json({
        data: plant,
        status: "Plant deleted successfully",
      });
    } else {
      return res.status(404).json({
        data: null,
        message: "No plant with that ID",
      });
    }
  } catch (error: any) {
    console.error("FULL ERROR:", error);
    return res.status(400).json({
      message: "error deleting plant",
      error: error.message, // send the real error to the response
      data: null,
    });
  }
};
// filter plants by request query parameters
export const SearchPlants = async (req: Request, res: Response) => {
  const searchParams = req.query;

  try {
    const matchingPlants = await Plants.find(searchParams);
    res.json(matchingPlants);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Failed to search plants" });
  }
};

export const uploadPlantImage = async (req: Request, res: Response) => {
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
  } catch (error) {
    res.status(400).json({
      message: "Error uploading plant image",
      data: null,
    });
  }
};
