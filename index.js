
import express from 'express';
import cors from 'cors'; 
import bodyParser from 'body-parser';   
import dotenv from 'dotenv'; 
import mongoose from 'mongoose';
import route from './route/userRouter.js';

const app = express();
dotenv.config();
app.use(cors());
app.use(bodyParser.json());
app.use("/api", route);

const PORT  = process.env.PORT;
const mongodbUrl = process.env.MONGO_URL
console.error(mongodbUrl)


mongoose
.connect(mongodbUrl)
.then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    })
})
.catch((error) => {
    console.log("Error connecting to MongoDB:", error.message);
});
