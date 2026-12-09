import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import addtocartValidator from "../validator/cart.validator.js";
import { addtocartController } from "../controllers/cart.controller.js";
const router = Router();
//{productID,quantity,size} = req.body
router.post(
  "/addtocart",
  authenticate,
  addtocartValidator,
  addtocartController,
);
export default router;