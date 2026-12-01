import { Request, Response } from "express";
import { PlantParam } from "../types";
export declare const CreatePlant: (req: Request<any, any, PlantParam>, res: Response) => Promise<void>;
export declare const GetAllPlants: (_: Request, res: Response) => Promise<void>;
export declare const GetPlant: (req: Request, res: Response) => Promise<void>;
export declare const UpdatePlant: (req: Request, res: Response) => Promise<void>;
export declare const DeletePlant: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const SearchPlants: (req: Request, res: Response) => Promise<void>;
export declare const uploadPlantImage: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=plant.controller.d.ts.map