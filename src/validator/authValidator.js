import { body, validationResult } from "express-validator";

export const registerValidator = [
  body("email")
    .exists()
    .withMessage("E-mail is required")
    .bail()
    .isEmail()
    .withMessage("Invalid E-mail"),
  body("name")
    .exists()
    .withMessage("Name is required")
    .bail()
    .isString()
    .withMessage("Name must be in String")
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must in between 2 and 50 characters"),
  body("password")
    .exists()
    .withMessage("password is required")
    .bail()
    .isString()
    .withMessage("Password must be a String")
    .trim()
    .isLength({ min: 6 })
    .withMessage("Password must be of atleast 6 characters"),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        message: "Invalid Request",
        errors: errors.array(),
      });
    }
    next();
  },
];

export const loginValidator = [
  body("email")
    .exists()
    .withMessage("E-mail is required")
    .bail()
    .isEmail()
    .withMessage("Invalid E-mail"),
  body("password")
    .exists()
    .withMessage("Password is required").bail()
    .isString()
    .withMessage("Password must be a String")
    .trim()
    .isLength({ min: 6 })
    .withMessage("Password must be of atleast 6 characters"),
    (req,res,next)=>{
      const errors = validationResult(req)
      if(!errors.isEmpty()){
        return res.status(400).json({
          message:"Invalid request",
          errors:errors.array()
        })
      }
      next()
    }
];