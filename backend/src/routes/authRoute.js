import express from "express";
import { register, login } from "../controller/auth.controller.js";
import { registerValidation, loginValidation, } from "../validation/auth.validation.js";
import { validate } from "../middleware/validate.js";

const router = express.Router();

router.post(
    "/register",
    registerValidation,
    validate,
    register
);

router.post(
    "/login",
    loginValidation,
    validate,
    login
);

export default router;
