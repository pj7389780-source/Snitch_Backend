import { Router } from "express";
import { listValidator, productbyIdValidator, productValidator, unlistValidator } from "../validator/product.validator.js";
import { authenticate } from "../middleware/auth.middleware.js";
import {checkSeller, parseRequires} from "../middleware/product.middleware.js";
import upload from '../config/mutter.config.js'
import { getAllProducts, getAllProductsSeller, getHomeProducts, getProductbyId, listController, productController, unlistController } from "../controllers/product.controller.js";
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
router.get("/seller", authenticate, checkSeller, getAllProductsSeller);
router.post(
  "/unlist/:id",
  authenticate,
  checkSeller,
  unlistValidator,
  unlistController,
);
router.post(
  "/list/:id",
  authenticate,
  checkSeller,
  listValidator,
  listController,
);
router.get("/home", getHomeProducts);
// router.get("/:category",getCategoryBasedProducts)
router.get("/:id",productbyIdValidator, getProductbyId);
export default router;