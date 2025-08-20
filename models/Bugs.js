import mongoose from "mongoose";

const bugSchema = new mongoose.Schema({
    description: { type: String, required: true },
    status: { type: String, enum: ["open", "completed", "closed"], default: "open" },
    raisedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    moduleId: { type: mongoose.Schema.Types.ObjectId, ref: "Module", required: true },
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true }
}, { timestamps: true });

export default mongoose.model("Bug", bugSchema);
