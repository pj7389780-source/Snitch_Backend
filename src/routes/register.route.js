import { Router } from "express";
import { loginValidator, registerValidator } from "../validator/auth.validator.js";
import { getMe, loginController, refresh, registerController } from "../controllers/auth.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = Router()

//register API
router.post("/register", registerValidator, registerController);
//Login API
router.post("/login", loginValidator, loginController);
//refresh API
router.post("/refresh", refresh);
//Getme
router.get("/me", authenticate, getMe);
export default router;