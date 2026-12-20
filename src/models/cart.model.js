import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
  products: [
    {
      product: {
        type: mongoose.Types.ObjectId,  
        ref: "product",
      },
      quantity: {
        type: Number,
        default: 1,
        min: 1,
      },
      size: {
        type: String,
        emun: ["XS", "S", "M", "L", "XL", "XXL"],
      },
    },
  ],
  buyer: {
    type: mongoose.Types.ObjectId,
    required: true,
  },
},
{
  timestamps: true
}
);

const cartModel = mongoose.model("cart", cartSchema);
export default cartModel;
