import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js";
import authRoutes from "./routes/auth.js"; // ✅ added

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(cors());

app.use("/api", chatRoutes);
app.use("/api/auth", authRoutes); // ✅ added

app.get("/", (req, res) => {
    res.json({ message: "Apnai is running!" });
});

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected with Database!");
    } catch (err) {
        console.log("Failed to connect with DB", err);
    }
};

app.listen(PORT, async () => {
    console.log(`Server running on port ${PORT}`);
    await connectDB();
});