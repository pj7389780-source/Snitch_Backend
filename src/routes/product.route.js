import { Router } from "express";
import { productValidator } from "../validator/product.validator.js";
import { authenticate } from "../middleware/auth.middleware.js";
import {checkSeller, parseRequires} from "../middleware/product.middleware.js";
import upload from '../config/mutter.config.js'
import { getAllProducts, productController } from "../controllers/product.controller.js";
const router = Router();

router.post(
  "/",
  authenticate,
  checkSeller,
  upload.array("images"),
  parseRequires,
  productValidator,
  productController,
);
router.get("/",authenticate, getAllProducts);
export default router;