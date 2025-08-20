import mongoose from "mongoose";

const moduleSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: String,
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true },
}, { timestamps: true });

moduleSchema.index({ name: 1, projectId: 1 }, { unique: true });

export default mongoose.model("Module", moduleSchema);
