import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      minLength: 2,
      maxLength: 50,
    },
    description: {
      type: String,
      required: true,
      minLength: 20,
      maxLength: 500,
    },
    images: {
      type: [String],
      validate: {
        validator: (images) => images.length <= 5,
        message: "A product can have a maximum of 5 images",
      },
    },
    gender: {
      type: String,
      required: true,
      enum: ["Men", "Women", "Unisex"],
    },
    price: {
      amount: {
        required: true,
        type: Number,
        default: 0,
      },
      currency: {
        type: String,
        default: "INR",
        enum: ["INR", "USD"],
      },
    },
    sizes: [
      {
        size: {
          type: String,
          required: true,
          enum: ["XS", "S", "M", "L", "XL", "XXL"],
        },
        stock: {
          type: Number,
          default: 0,
          min: 0,
        },
      },
    ],
    category: {
      type: String,
      required: true,
      enum: [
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
      ],
    },
    seller: {
      type: mongoose.Types.ObjectId,
      required: true,
      ref: "users",
    },
    published: {
      type: Boolean,
      default: false,
      enum: [true, false],
    },
  },
  {
    timestamps: true,
  },
);

const productModel = mongoose.model("product", productSchema);
export default productModel;
