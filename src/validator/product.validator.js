import { body, validationResult } from "express-validator";

export const productValidator = [
  body("title")
    .exists()
    .withMessage("Title is required")
    .bail()
    .isString()
    .withMessage("Title must be in string")
    .trim()
    .isLength({ min: 2, max: 50 })
    .isAlpha("en-US", { ignore: " -" })
    .withMessage(
      "Title can only have english small case and capital case character",
    ),
  body("description")
    .exists()
    .withMessage("Description is required")
    .bail()
    .isString()
    .withMessage("Description must be in String")
    .bail()
    .trim()
    .isLength({ min: 20, max: 500 })
    .withMessage("Description must be in between 20 and 500 characters"),
  body("price.amount")
    .exists()
    .withMessage("Prize amount is required")
    .bail()
    .isFloat({ min: 0 })
    .withMessage("price amount must be in float"),
  body("price.currency")
    .exists()
    .withMessage("price currency is required")
    .bail()
    .isString()
    .withMessage("price currency must be in String")
    .bail()
    .isIn(["INR", "USD"])
    .withMessage("currency must be in USD or IND"),
  body("sizes")
    .isArray({ min: 1 })
    .withMessage("Sizes must be a non-empty array"),
  body("sizes.*.size")
    .exists()
    .withMessage("size must be present in every object of array")
    .bail()
    .isString()
    .withMessage("size must be in string")
    .trim()
    .isIn(["XS", "S", "M", "L", "XL", "XXL"])
    .withMessage("size must be in XS,S,M,L,XL,XXL"),
  body("sizes.*.stock")
    .exists()
    .withMessage("stock must be present in every entry of the sizes array")
    .bail()
    .isInt()
    .withMessage("stock must be a numeric value"),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Invalid request",
        errors,
      });
    }
    next();
  },
];