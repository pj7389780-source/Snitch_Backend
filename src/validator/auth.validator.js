import { body, validationResult } from "express-validator";

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message:
        "Request validation failed. Please review the provided information.",
      errors: errors.array().map((error) => ({
        field: error.path,
        message: error.msg,
      })),
    });
  }

  next();
};

export const registerValidator = [
  body("email")
    .exists()
    .withMessage("Email address is required.")
    .bail()
    .isString()
    .withMessage("Email address must be provided as a string.")
    .bail()
    .isEmail()
    .withMessage("Please provide a valid email address.")
    .normalizeEmail(),

  body("name")
    .exists()
    .withMessage("Full name is required.")
    .bail()
    .isString()
    .withMessage("Full name must be provided as a string.")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Full name cannot be empty.")
    .bail()
    .isLength({ min: 2, max: 50 })
    .withMessage("Full name must contain between 2 and 50 characters."),

  body("password")
    .exists()
    .withMessage("Password is required.")
    .bail()
    .isString()
    .withMessage("Password must be provided as a string.")
    .bail()
    .isLength({ min: 6 })
    .withMessage("Password must contain at least 6 characters."),

  validateRequest,
];

export const loginValidator = [
  body("email")
    .exists()
    .withMessage("Email address is required.")
    .bail()
    .isString()
    .withMessage("Email address must be provided as a string.")
    .bail()
    .isEmail()
    .withMessage("Please enter a valid email address.")
    .normalizeEmail(),

  body("password")
    .exists()
    .withMessage("Password is required.")
    .bail()
    .isString()
    .withMessage("Password must be provided as a string.")
    .bail()
    .notEmpty()
    .withMessage("Password cannot be empty."),

  validateRequest,
];
