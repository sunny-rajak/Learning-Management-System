import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import enrollmentRoutes from "./routes/enrollmentRoutes.js";

import { createCourse } from "./controllers/courseController.js";
import { requireAuth, requireRole } from "./middlewares/authMiddleware.js";

dotenv.config();
const app = express();

const corsOptions = {
    origin: "https://learning-management-system-virid-five.vercel.app/",
    optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/enrollments", enrollmentRoutes);

app.post("/api/courses", requireAuth, requireRole("instructor"), createCourse);

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("✅ MongoDB connected");
        app.listen(process.env.PORT || 5000, () =>
            console.log(`🚀 Server running on port ${process.env.PORT || 5000}`)
        );
    })
    .catch((err) => console.error("❌ MongoDB connection error:", err));
