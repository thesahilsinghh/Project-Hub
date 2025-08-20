import Bugs from "../models/Bugs.js";

export const createNewBug = async (data) => {
    const { description, status, moduleId, projectId, raisedBy } = data
    const bug = new Bugs({ description, status: status || "open", moduleId, projectId, raisedBy });
    await bug.save();
    return bug;
}

export const getAllBugsByProjectId = async (projectId) => {
    const bugs = await Bugs.find({ projectId })
        .populate("moduleId", "name");
    return bugs;
}
export const updateBugStatusById = async (bugId, status) => {
    const allowedStatuses = ["open", "completed", "closed"];
    if (!allowedStatuses.includes(status)) {
        throw new Error("Invalid status value");
    }
    const updatedBug = await Bugs.findByIdAndUpdate(
        bugId,
        { status },
        { new: true, runValidators: true }
    )
        .populate("moduleId", "name");
    if (!updatedBug) {
        throw new Error("Bug not found");
    }

    return updatedBug;
}
