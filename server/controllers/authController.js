const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/user");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const registerUser = async (req, res) => {
    const body = req.body;

    if (
        !body ||
        typeof body.name !== "string" ||
        typeof body.email !== "string" ||
        typeof body.password !== "string" ||
        !body.name.trim() ||
        !body.email.trim() ||
        !body.password ||
        body.password.length < 8
    ) {
        return res.status(400).json({
            success: false,
            message: "Name, email, and a password of at least 8 characters are required"
        });
    }

    const name = body.name.trim();  
    const email = body.email.trim().toLowerCase();

    if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
        return res.status(400).json({
            success: false,
            message: "A valid email address is required"
        });
    }

    if (!process.env.JWT_SECRET) {
        console.error("User registration failed: JWT_SECRET is not configured");
        return res.status(500).json({
            success: false,
            message: "Unable to register user"
        });
    }

    try {
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists"
            });
        }

        const user = new User({ name, email, password: body.password });
        await user.save();

        const token = jwt.sign(
            { userId: user._id.toString() },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(201).json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            },
            token
        });
    } catch (error) {
        if (error && error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists"
            });
        }

        if (error instanceof mongoose.Error.ValidationError) {
            return res.status(400).json({
                success: false,
                message: "Registration details are invalid"
            });
        }

        console.error("User registration failed:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to register user"
        });
    }
};

const loginUser = async (req, res) => {
    const body = req.body;

    if (
        !body ||
        typeof body.email !== "string" ||
        typeof body.password !== "string" ||
        !body.email.trim() ||
        !body.password
    ) {
        return res.status(400).json({
            success: false,
            message: "Email and password are required"
        });
    }

    const email = body.email.trim().toLowerCase();

    if (!process.env.JWT_SECRET) {
        console.error("User login failed: JWT_SECRET is not configured");
        return res.status(500).json({
            success: false,
            message: "Unable to log in"
        });
    }

    try {
        const user = await User.findOne({ email }).select("+password");

        if (!user || !(await user.comparePassword(body.password))) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { userId: user._id.toString() },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            },
            token
        });
    } catch (error) {
        console.error("User login failed:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to log in"
        });
    }
};

module.exports = { registerUser, loginUser };
