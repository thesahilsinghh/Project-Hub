import { getAllUsersService, loginUserService, registerUserService } from "../services/authService.js";


export const registerUser = async (req, res) => {
    try {
        const data = await registerUserService(req.body);
        res.status(201).json(data);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const loginUser = async (req, res) => {
    try {
        const { username, password } = req.body;
        const data = await loginUserService(username, password);
        res.cookie("token", data.token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 24 * 60 * 60 * 1000
        });
        res.status(200).json(data);
    } catch (error) {
        res.status(401).json({ message: error.message });
    }
};


export const getAllUsers = async (req, res) => {
    try {
        const { userQuery } = req.query;
        const data = await getAllUsersService(userQuery || '');
        res.status(200).json(data)
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}

export const getMe = async (req, res) => {
    try {
        res.status(200).json({
            success: true,
            user: req.user
        });
    } catch (err) {
        res.status(500).json({ success: false, message: "Server error" });
    }
};