import { Document, Model, Types } from "mongoose";
import { ObjectId } from "mongodb";
export interface Plant extends Document {
    _id: ObjectId;
    createdAt: Date;
    updatedAt: Date;
    name: string;
    scientificName: string;
    family: string;
    height: number;
    width: number;
    waterNeeds: string;
    sunlight: string;
    soilType: string;
    isIndoor: boolean;
    isEdible: boolean;
    isToxic: boolean;
    flowering: boolean;
}
export interface PlantParam {
    name: string;
    scientificName: string;
    family: string;
    height: number;
    width: number;
    waterNeeds: string;
    sunlight: string;
    soilType: string;
    isIndoor?: boolean;
    isEdible?: boolean;
    isToxic?: boolean;
    flowering?: boolean;
}
export interface User extends Document {
    _id: Types.ObjectId;
    name: "string";
    email: "string";
    password: "string";
    createdAt: Date;
    updatedAT: Date;
}
export interface UserParam {
    name: string;
    email: string;
    password: string;
}
export interface UserModel extends Model<User> {
    createUser(param: 'UserParam'): Promise<User>;
}
export interface PlantModel extends Model<Plant> {
    createPlant(param: PlantParam): Promise<Plant>;
    getAllPlants(): Promise<Plant[]>;
    updatePlant(id: string, data: PlantParam): Promise<Plant | null>;
    deletePlant(id: string): Promise<Plant | null>;
}
//# sourceMappingURL=types.d.ts.map