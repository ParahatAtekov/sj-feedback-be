import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

import feedbackRouter from "./routes/feedback";


const app = express();
const port = process.env.PORT || 5000;

app.use(cors( {origin: 'http://localhost:3000'}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/feedback', feedbackRouter);

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});