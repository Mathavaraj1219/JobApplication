import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import applicationRouter from './router/serverRoute.js';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/application',applicationRouter);

const port = process.env.PORT;

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDB connected successfully");
    app.listen(port, ()=> console.log(`Server running on port ${port}`));
})
.catch((err)=>{
    console.log(err);
})