import { createNewProject, getAllProjects } from "../services/projectServices.js";

export const createProject = async (req, res) => {
    try {
        const project = await createNewProject({ ...req.body, createdBy: req.user._id });
        res.status(201).json(project);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

export const getProjects = async (req, res) => {
    try {
        const projects = await getAllProjects();
        res.status(200).json(projects);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
