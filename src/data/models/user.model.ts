import { model } from "mongoose";
import { User, UserModel, UserParam } from "../../types";
import { userSchema } from "../schemas/user.schema";



userSchema.statics.createUser = async function (param: UserParam) {
  return this.create(param);
};

export const Users = model<User, UserModel>("User", userSchema);