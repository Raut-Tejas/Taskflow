const mongoose = require("mongoose");
const Task = require("../models/task");

const isInvalidInputError = (error) =>
    error instanceof mongoose.Error.ValidationError ||
    error instanceof mongoose.Error.CastError;

const isObjectBody = (body) =>
    body !== null && typeof body === "object" && !Array.isArray(body);

const createTask = async (req, res) => {
    const body = req.body;

    if (!isObjectBody(body) || typeof body.title !== "string" || !body.title.trim()) {
        return res.status(400).json({
            success: false,
            message: "A non-empty title is required"
        });
    }

    try {
        const task = new Task({
            title: body.title.trim(),
            description: body.description,
            priority: body.priority,
            dueDate: body.dueDate,
            user: req.user
        });

        await task.save();

        return res.status(201).json({
            success: true,
            task
        });
    } catch (error) {
        if (isInvalidInputError(error)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task input"
            });
        }

        console.error("Task creation failed:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to create task"
        });
    }
};

const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ user: req.user }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            tasks
        });
    } catch (error) {
        console.error("Task retrieval failed:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to retrieve tasks"
        });
    }
};

const updateTask = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }

    const body = req.body;
    const allowedFields = ["title", "description", "status", "priority", "dueDate"];

    if (
        !isObjectBody(body) ||
        Object.keys(body).length === 0 ||
        Object.keys(body).some((field) => !allowedFields.includes(field))
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid task input"
        });
    }

    const updates = { ...body };

    if (Object.prototype.hasOwnProperty.call(updates, "title")) {
        if (typeof updates.title !== "string" || !updates.title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Title must be a non-empty string"
            });
        }

        updates.title = updates.title.trim();
    }

    try {
        const task = await Task.findOneAndUpdate(
            { _id: id, user: req.user },
            updates,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            task
        });
    } catch (error) {
        if (isInvalidInputError(error)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task input"
            });
        }

        console.error("Task update failed:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to update task"
        });
    }
};

const deleteTask = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }

    try {
        const task = await Task.findOneAndDelete({ _id: id, user: req.user });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });
    } catch (error) {
        console.error("Task deletion failed:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to delete task"
        });
    }
};

module.exports = { createTask, getTasks, updateTask, deleteTask };
