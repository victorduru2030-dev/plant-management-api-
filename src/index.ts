import express from 'express'
import { connect  } from 'mongoose'
import dotenv from 'dotenv'
//victorduru2030_db_user
//puCfqqUKSwtF56eG
import { router as plantRouter } from "./router/plant.router";
import { router as userRouter } from "./router/user.router";


dotenv.config();

const app = express()

app.use(express.json());
app.use(plantRouter);
app.use("/auth", userRouter);   

const DB_USERNAME =  process.env.DB_USERNAME
const DB_PASSWORD = process.env.DB_PASSWORD
const PORT = process.env.PORT || 3000




async function main() {
    await connect(`mongodb://${DB_USERNAME}:${DB_PASSWORD}@ac-kv72fj6-shard-00-00.w8jmtbz.mongodb.net:27017,ac-kv72fj6-shard-00-01.w8jmtbz.mongodb.net:27017,ac-kv72fj6-shard-00-02.w8jmtbz.mongodb.net:27017/?ssl=true&replicaSet=atlas-82rkgh-shard-0&authSource=admin`)
    console.log("database connection successful")
    app.listen(PORT, function(){
        console.log(`server running on PORT ${PORT}`)
    })
}

main()

app.get("/test", (req, res) => {
    res.json({ message: "server is working"})
});