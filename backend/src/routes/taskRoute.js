import express from "express";
import { protectRoute } from "../middleware/auth.js";
import { createTask, getTasks, getTaskById, updateTask, deleteTask } from "../controller/task.controller.js";
import { createTaskValidation, updateTaskValidation, } from "../validation/task.validation.js";
import { validate } from "../middleware/validate.js";

const router = express.Router();

router.use(protectRoute);

router.post("/", createTaskValidation, validate, createTask);

router.get("/", getTasks);

router.get("/:id", getTaskById);

router.put("/:id", updateTaskValidation, validate, updateTask);

router.delete("/:id", deleteTask);

export default router;
