import { body, validationResult ,param} from "express-validator";

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Product validation failed. Please review the provided details.",
      errors: errors.array().map((error) => ({
        field: error.path,
        message: error.msg,
      })),
    });
  }

  next();
};

export const productValidator = [
  body("title")
    .exists()
    .withMessage("Product title is required.")
    .bail()
    .isString()
    .withMessage("Product title must be provided as a string.")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Product title cannot be empty.")
    .bail()
    .isLength({ min: 2, max: 50 })
    .withMessage("Product title must contain between 2 and 50 characters."),

  body("description")
    .exists()
    .withMessage("Product description is required.")
    .bail()
    .isString()
    .withMessage("Product description must be provided as a string.")
    .bail()
    .trim()
    .isLength({ min: 20, max: 500 })
    .withMessage(
      "Product description must contain between 20 and 500 characters.",
    ),

  body("price.amount")
    .exists()
    .withMessage("Product price is required.")
    .bail()
    .isFloat({ min: 0 })
    .withMessage("Product price must be a valid non-negative number.")
    .toFloat(),

  body("price.currency")
    .exists()
    .withMessage("Product currency is required.")
    .bail()
    .isString()
    .withMessage("Product currency must be provided as a string.")
    .bail()
    .isIn(["INR", "USD"])
    .withMessage("Unsupported currency. Accepted currencies are INR and USD."),

  body("sizes")
    .exists()
    .withMessage("Product sizes are required.")
    .bail()
    .isArray({ min: 1 })
    .withMessage("At least one product size must be provided."),

  body("sizes.*.size")
    .exists()
    .withMessage("Size is required for every size entry.")
    .bail()
    .isString()
    .withMessage("Product size must be provided as a string.")
    .bail()
    .trim()
    .isIn(["XS", "S", "M", "L", "XL", "XXL"])
    .withMessage(
      "Invalid product size. Allowed sizes are XS, S, M, L, XL, and XXL.",
    ),

  body("sizes.*.stock")
    .exists()
    .withMessage("Stock quantity is required for every size entry.")
    .bail()
    .isInt({ min: 0 })
    .withMessage("Stock quantity must be a non-negative integer.")
    .toInt(),
  body("category")
    .exists()
    .withMessage("Product category is required.")
    .bail()
    .isString()
    .withMessage("Category must be in String")
    .isIn([
      // Upperwear
      "T-Shirts",
      "Shirts",
      "Polo T-Shirts",
      "Overshirts",
      "Sweatshirts",
      "Hoodies",
      "Sweaters",
      "Jackets",
      "Blazers",

      // Bottomwear
      "Jeans",
      "Trousers",
      "Cargo Pants",
      "Joggers",
      "Shorts",
      "Chinos",

      // Footwear
      "Sneakers",
      "Shoes",

      // Innerwear & Nightwear
      "Boxers",
      "Pyjamas",
      "Night Suits",

      // Accessories
      "Bags",
      "Belts",
      "Sunglasses",
      "Bracelets",
      "Chains",
      "Other Accessories",

      // Fragrances
      "Perfumes",
    ]),

  validateRequest,
];
export const unlistValidator = [
  param("id")
    .exists()
    .withMessage("Product ID is required")
    .bail()
    .isString()
    .withMessage("Product ID must be in String")
    .bail()
    .isMongoId()
    .withMessage("Invalid MongoDB ID"),
  validateRequest,
];
export const listValidator = [
  param("id")
    .exists()
    .withMessage("Product ID is required")
    .bail()
    .isString()
    .withMessage("Product ID must be in String")
    .bail()
    .isMongoId()
    .withMessage("Invalid MongoDB ID"),
  validateRequest,
];

export const productbyIdValidator =[
  param("id")
    .exists()
    .withMessage("Product ID is required")
    .bail()
    .isString()
    .withMessage("Product ID must be in String")
    .bail()
    .isMongoId()
    .withMessage("Invalid MongoDB ID"),
  validateRequest,
]

