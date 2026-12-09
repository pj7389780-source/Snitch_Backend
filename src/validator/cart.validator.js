import { body, validationResult } from "express-validator";

export const addtocartValidator = [
  body("productID")
    .exists()
    .withMessage("Product ID is required.")
    .bail()
    .isString()
    .withMessage("Product ID must be a string.")
    .bail()
    .isMongoId()
    .withMessage("Invalid Product ID. Please provide a valid MongoDB ID."),

  body("quantity")
    .exists()
    .withMessage("Product quantity is required.")
    .bail()
    .isInt({ min: 1 })
    .withMessage("Quantity must be a positive integer (minimum 1)."),

  body("size")
    .exists()
    .withMessage("Product size is required.")
    .bail()
    .isString()
    .withMessage("Product size must be a string.")
    .bail()
    .isIn(["XS", "S", "M", "L", "XL", "XXL"])
    .withMessage(
      "Invalid product size. Allowed sizes are XS, S, M, L, XL, and XXL.",
    ),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Cart validation failed. Please check the provided details.",
        errors: errors.array().map((error) => ({
          field: error.path,
          message: error.msg,
        })),
      });
    }

    next();
  },
];

export default addtocartValidator;
