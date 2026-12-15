import productModel from "../models/product.model.js";
import uploadImages from "../services/ImageKit.service.js";

export const productController = async (req, res) => {
  const { title, description, price, sizes,category } = req.body;
  const files = req.files;
  const imageUrls = await Promise.all(
    files.map(async (file) => {
      return await uploadImages(file.buffer, file.originalname);
    }),
  );
  const product = await productModel.create({
    title,
    description,
    images: imageUrls,
    price,
    sizes,
    seller: req.user.userId,
    category,
  });

  res.status(201).json({
    message: "Product created successfully",
    data: {
      product,
    },
  });
};
export const getAllProducts = async (req, res) => {
  const products = await productModel.find({ published: true });
  res.status(200).json({
    message: "All products fetched successfully",
    data: {
      products,
    },
  });
};
export const unlistController = async(req,res)=>{
  const {id} = req.params
  await productModel.findByIdAndUpdate({ _id:id }, { published :false});
  res.status(200).json({
    message:"Product unlisted successfully"
  })
}
export const listController = async (req, res) => {
    const { id } = req.params;
    await productModel.findByIdAndUpdate({ _id:id }, { published: true });
    res.status(200).json({
      message: "Product listed successfully",
    });
  }