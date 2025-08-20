import Project from "../models/Project.js";

export const createNewProject = async (data) => {
    const { name, description, createdBy } = data
    const project = new Project({ name, description, createdBy });
    await project.save();
    return project;
}

export const getAllProjects = async () => {
    const projects = await Project.find().populate("createdBy", "username");
    return projects
}