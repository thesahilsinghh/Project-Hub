import { createNewBug, getAllBugsByProjectId, updateBugStatusById } from "../services/bugServices.js";

export const createBug = async (req, res) => {
    try {
        const bug = await createNewBug({ ...req.body, raisedBy: req.user._id });
        res.status(201).json(bug);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

export const getBugsByProject = async (req, res) => {
    try {
        const bugs = await getAllBugsByProjectId(req.params.projectId)
        res.status(200).json(bugs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
export const updateBugStatus = async (req, res) => {
    try {
        const bug = await updateBugStatusById(req.params.bugId, req.body.status)
        res.status(200).json(bug);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

