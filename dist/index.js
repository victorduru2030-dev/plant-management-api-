"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = require("mongoose");
const dotenv_1 = __importDefault(require("dotenv"));
//victorduru2030_db_user
//puCfqqUKSwtF56eG
const plant_router_1 = require("./router/plant.router");
const user_router_1 = require("./router/user.router");
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use(plant_router_1.router);
app.use("/auth", user_router_1.router);
const DB_USERNAME = process.env.DB_USERNAME;
const DB_PASSWORD = process.env.DB_PASSWORD;
const PORT = process.env.PORT || 3000;
async function main() {
    await (0, mongoose_1.connect)(`mongodb://${DB_USERNAME}:${DB_PASSWORD}@ac-kv72fj6-shard-00-00.w8jmtbz.mongodb.net:27017,ac-kv72fj6-shard-00-01.w8jmtbz.mongodb.net:27017,ac-kv72fj6-shard-00-02.w8jmtbz.mongodb.net:27017/?ssl=true&replicaSet=atlas-82rkgh-shard-0&authSource=admin`);
    console.log("database connection successful");
    app.listen(PORT, function () {
        console.log(`server running on PORT ${PORT}`);
    });
}
main();
app.get("/test", (req, res) => {
    res.json({ message: "server is working" });
});
//# sourceMappingURL=index.js.map