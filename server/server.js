import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import productRoutes from "./routes/productRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/products", productRoutes);

// Root route
app.get("/", (req, res) => {
res.send("API is running...");
});

// DB Connection
mongoose
.connect(process.env.MONGO_URI)
.then(() => {
console.log("MongoDB Connected");
app.listen(process.env.PORT || 5000, () => {
console.log("Server running on port 5000");
});
})
.catch((err) => console.log(err));
