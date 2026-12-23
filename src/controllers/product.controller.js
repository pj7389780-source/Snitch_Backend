import productModel from "../models/product.model.js";
import uploadImages from "../services/ImageKit.service.js";

export const productController = async (req, res) => {
  const { title, description, price, sizes, category, gender } = req.body;
  const files = req.files;
  const imageUrls = await Promise.all(
    files.map(async (file) => {
      return await uploadImages(file.buffer, file.originalname);
    }),
  );
  const product = await productModel.create({
    title,
    description,
    gender,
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
export const getAllProductsSeller = async (req, res) => {
  const products = await productModel.find();
  res.status(200).json({
    message: "All products fetched successfully",
    data: {
      products,
    },
  });
};
export const unlistController = async (req, res) => {
  const { id } = req.params;
  await productModel.findByIdAndUpdate({ _id: id }, { published: false });
  res.status(200).json({
    message: "Product unlisted successfully",
  });
};
export const listController = async (req, res) => {
  const { id } = req.params;
  await productModel.findByIdAndUpdate({ _id: id }, { published: true });
  res.status(200).json({
    message: "Product listed successfully",
  });
};
export const getHomeProducts = async (req, res) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const products = await productModel.aggregate([
      {
        $match: {
          published: true,
        },
      },
      {
        $facet: {
          trending: [{ $sort: { createdAt: -1, _id: -1 } }, { $limit: 8 }],

          men: [
            { $match: { gender: "Men" } },
            { $sort: { createdAt: -1, _id: -1 } },
            { $limit: 4 },
          ],

          women: [
            { $match: { gender: "Women" } },
            { $sort: { createdAt: -1, _id: -1 } },
            { $limit: 4 },
          ],

          newArrivals: [
            {
              $match: {
                updatedAt: { $gte: thirtyDaysAgo },
              },
            },
            { $sort: { createdAt: -1, _id: -1 } },
            { $limit: 4 },
          ],
        },
      },
    ]);

    return res.status(200).json({
      success: true,
      data: products[0],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getCategoryBasedProducts = async (req, res) => {
  const { category } = req.params;
  const categoryBasedProducts = await productModel.aggregate();
};

export const getProductbyId = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await productModel.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product fetched successfully",
      data: {
        product,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};