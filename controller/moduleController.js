import { createNewModule, getModuleByProjectId, gettAllModules } from "../services/moduleServices.js";

export const createModule = async (req, res) => {
    try {
        const module = await createNewModule(req.body)
        res.status(201).json(module);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

export const getAllModules = async (req, res) => {
    try {
        const modules = await gettAllModules();
        res.status(200).json(modules)
    } catch (error) {

    }
}
export const getModulesByProject = async (req, res) => {
    try {
        const modules = await getModuleByProjectId(req.params.projectId)
        res.status(200).json(modules);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
