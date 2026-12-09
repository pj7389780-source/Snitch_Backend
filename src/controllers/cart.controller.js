import cartModel from "../models/cart.model.js";
import productModel from "../models/product.model.js";

export const addtocartController = async (req, res) => {
  const { productID, quantity, size } = req.body;

  const product = await productModel.findById(productID);

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }
  const isSizeAvail = product.sizes.find((sizes) => sizes.size === size);
  if (!isSizeAvail) {
    return res.status(404).json({
      message: "Size is not Available",
    });
  }
  if (quantity > isSizeAvail.stock) {
    return res.status(400).json({
      message: "Insufficient Stock",
    });
  }
  const cart =
    (await cartModel.findOne({ buyer: req.user.userId })) ??
    (await cartModel.create({ buyer: req.user.userId }));
  const inCart = cart.products.find((p) => p.product.toString() === productID);
  if (inCart) {
    if (inCart.quantity + quantity > isSizeAvail.stock) {
      return res.status(400).json({
        message: "Insufficient Stock",
      });
    }
    await cartModel.updateOne(
      {
        buyer: req.user.userId,
        "products.product": productID,
        "products.size": size,
      },
      {
        $inc: {
          "products.$.quantity": quantity,
        },
      },
    );
    return res.status(200).json({
      message: "Product is added to cart",
    });
  }
  await cartModel.updateOne(
    {
      buyer: req.user.userId,
    },
    {
      $push: {
        products: {
          product: productID,
          quantity,
          size,
        },
      },
    },
  );

  res.status(200).json({
    message: "Product is added to cart",
  });
};
