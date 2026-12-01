"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Users = void 0;
const mongoose_1 = require("mongoose");
const user_schema_1 = require("../schemas/user.schema");
user_schema_1.userSchema.statics.createUser = async function (param) {
    return this.create(param);
};
exports.Users = (0, mongoose_1.model)("User", user_schema_1.userSchema);
//# sourceMappingURL=user.model.js.map