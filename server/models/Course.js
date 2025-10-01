import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
    {
        title: String,
        description: String,
        instructor: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        modules: [{ type: mongoose.Schema.Types.ObjectId, ref: "Module" }],
        thumbnail: {
            type: String,
            default:
                "https://via.placeholder.com/400x200.png?text=Course+Image",
        },
    },
    { timestamps: true }
);

export default mongoose.model("Course", courseSchema);
