import Task from "../model/Task.js";

/* CREATE TASK */
export const createTask = async (req, res) => {
    const { title, description } = req.body;

    const task = await Task.create({
        title,
        description,
        user: req.user._id,
    });

    res.status(201).json(task);
};

/* GET ALL TASKS */
export const getTasks = async (req, res) => {
    let tasks;

    // admin sees all tasks
    if (req.user.role === "admin") {
        tasks = await Task.find().populate("user", "name email");
    } else {
        // user sees only own tasks
        tasks = await Task.find({ user: req.user._id });
    }

    res.json(tasks);
};

/* GET SINGLE TASK */
export const getTaskById = async (req, res) => {
    const task = await Task.findById(req.params.id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    // user can access only own task
    if (
        req.user.role !== "admin" &&
        task.user.toString() !== req.user._id.toString()
    ) {
        return res.status(403).json({ message: "Access denied" });
    }

    res.json(task);
};

/* UPDATE TASK */
export const updateTask = async (req, res) => {
    const task = await Task.findById(req.params.id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    if (
        req.user.role !== "admin" &&
        task.user.toString() !== req.user._id.toString()
    ) {
        return res.status(403).json({ message: "Access denied" });
    }

    task.title = req.body.title ?? task.title;
    task.description = req.body.description ?? task.description;
    task.status = req.body.status ?? task.status;

    await task.save();

    res.json(task);
};

/* DELETE TASK */
export const deleteTask = async (req, res) => {
    const task = await Task.findById(req.params.id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    if (
        req.user.role !== "admin" &&
        task.user.toString() !== req.user._id.toString()
    ) {
        return res.status(403).json({ message: "Access denied" });
    }

    await task.deleteOne();

    res.json({ message: "Task deleted successfully" });
};
