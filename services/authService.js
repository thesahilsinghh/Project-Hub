import User from "../models/User.js";
import jwt from "jsonwebtoken";

const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
        expiresIn: "30d",
    });
};

//Register a new user
export const registerUserService = async (userData) => {
    const { username } = userData;

    // Check to user exists
    const existingUser = await User.findOne({ username });
    if (existingUser) {
        throw new Error("User already exists");
    }

    const newUser = await User.create(userData);
    return { _id: newUser._id, username: newUser.username, role: newUser.role, token: generateToken(newUser._id), };
};

// login user
export const loginUserService = async (username, password) => {
    const user = await User.findOne({ username }).select("+password");

    if (!user || !(await user.matchPassword(password))) {
        throw new Error("Invalid usernamme or password");
    }

    return {
        _id: user._id,
        username: user.username,
        role: user.role,
        token: generateToken(user._id),
    };
};

export const getAllUsersService = async (searchQuery) => {
    let filter = {};
    if (searchQuery) {
        filter.username = { $regex: searchQuery, $options: "i" };
    }
    const users = await User.find(filter).select("-password");
    return users;
};

