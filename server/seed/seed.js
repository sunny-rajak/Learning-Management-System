import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Course from "../models/Course.js";
import Module from "../models/Module.js";

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected...");
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

const seedData = async () => {
    try {
        await User.deleteMany();
        await Course.deleteMany();
        await Module.deleteMany();

        const salt = await bcrypt.genSalt(10);
        const hashInstructor = await bcrypt.hash("password123", salt);
        const hashStudent = await bcrypt.hash("password123", salt);

        const instructor = await User.create({
            name: "John Doe",
            email: "john@lms.com",
            passwordHash: hashInstructor,
            role: "instructor",
        });

        const student = await User.create({
            name: "Jane Smith",
            email: "jane@lms.com",
            passwordHash: hashStudent,
            role: "student",
        });

        const introModule = await Module.create({
            title: "Introduction",
            lessons: ["Welcome to the course", "Overview of Full Stack"],
        });

        const frontendModule = await Module.create({
            title: "Frontend Development",
            lessons: ["React Basics", "State Management", "Routing"],
        });

        const backendModule = await Module.create({
            title: "Backend Development",
            lessons: ["Express Basics", "MongoDB", "REST APIs"],
        });

        await Course.create({
            title: "Full Stack Development",
            description: "Learn MERN stack development step by step.",
            instructor: instructor._id,
            modules: [introModule._id, frontendModule._id, backendModule._id],
            thumbnail:
                "https://img.freepik.com/free-vector/programming-concept-illustration_114360-1351.jpg",
        });

        const basicsModule = await Module.create({
            title: "Basics of DSA",
            lessons: ["Introduction to Algorithms", "Complexity Analysis"],
        });

        const arrayModule = await Module.create({
            title: "Arrays & Strings",
            lessons: [
                "Array Operations",
                "Two Pointers Technique",
                "String Manipulation",
            ],
        });

        const sortingModule = await Module.create({
            title: "Sorting & Searching",
            lessons: ["Bubble Sort", "Merge Sort", "Binary Search"],
        });

        const graphModule = await Module.create({
            title: "Graphs & Trees",
            lessons: ["Tree Traversals", "Graph Representations", "BFS & DFS"],
        });

        await Course.create({
            title: "Data Structures & Algorithms",
            description: "Master problem-solving with core DSA concepts.",
            instructor: instructor._id,
            modules: [
                basicsModule._id,
                arrayModule._id,
                sortingModule._id,
                graphModule._id,
            ],
            thumbnail:
                "https://img.freepik.com/free-vector/data-science-concept-illustration_114360-7570.jpg",
        });

        console.log("✅ Seed Data Inserted Successfully");
        console.log("Login Credentials:");
        console.log("Instructor → john@lms.com / password123");
        console.log("Student → jane@lms.com / password123");

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

connectDB().then(seedData);
