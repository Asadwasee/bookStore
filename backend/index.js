import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bookRoutes from "./route/book.route.js";
import userRoutes from "./route/user.route.js";
import cors from "cors";


const app = express();
app.use(cors());
app.use(express.json());

dotenv.config();
const URL = process.env.MongoDBURL;

// connect to mongodb
mongoose.connect(URL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => console.log(" MongoDB connection error:", error));

// define routes
app.use("/book", bookRoutes);
app.use("/user", userRoutes);


const port = process.env.PORT || 4000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
