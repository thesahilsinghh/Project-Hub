import Module from "../models/Module.js";

export const createNewModule = async (data) => {
    const { name, description, projectId } = data;
    const module = new Module({ name, description, projectId });
    await module.save();
    return module;
}
export const getModuleByProjectId = async (projectId) => {
    const module = await Module.find({ projectId });
    return module;
}
export const gettAllModules = async () => {
    const modules = await Module.find();
    return modules;
}