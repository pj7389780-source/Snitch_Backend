import { Router } from "express";
import { productValidator } from "../validator/product.validator.js";
import { authenticate } from "../middleware/auth.middleware.js";
import {checkSeller} from "../middleware/product.middleware.js";
import upload from '../config/mutter.config.js'
import uploadImages from "../services/ImageKit.service.js";
import productModel from "../models/product.model.js";
import { productController } from "../controllers/product.controller.js";
const router = Router();

router.post(
  "/",
  authenticate,
  checkSeller,
  upload.array("images"),
  (req, res, next) => {
    req.body?.sizes && (req.body.sizes = JSON.parse(req.body.sizes));
    req.body?.price && (req.body.price = JSON.parse(req.body.price));
    next();
  },
  productValidator,
  productController,
);
export default router;