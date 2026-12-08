import productModel from "../models/product.model.js";
import uploadImages from "../services/ImageKit.service.js";

export const productController =   async(req, res) => {
    const { title, description, price, sizes } = req.body;
    const files = req.files;
   const imageUrls = await Promise.all(
     files.map(async (file) => {
       return await uploadImages(file.buffer, file.originalname);
     }),
   );
   const DBresponse = await productModel.create({
     title,
     description,
     images:imageUrls,
     price,
     sizes,
     seller: req.user.userId,
   }); 
    
    res.status(201).json({
      DBresponse,
    });
  }