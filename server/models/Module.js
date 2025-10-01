import mongoose from "mongoose";

const moduleSchema = new mongoose.Schema(
    {
        title: String,
        lessons: [String],
    },
    { timestamps: true }
);

export default mongoose.model("Module", moduleSchema);
