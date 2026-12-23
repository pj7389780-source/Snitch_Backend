import userModel from "../models/user.model.js";
import bcrypt from 'bcrypt'
import { createAccessToken, createRefreshToken, readRefreshToken } from "../util/auth.util.js";


export const registerController = async (req, res) => {
  const { email, password, name } = req.body;
  const isAlreadyExists = await userModel.findOne({
    email,
  });
  if (isAlreadyExists) {
    return res.status(400).json({
      message: "Invalid request",
      erorr: "Email already exists",
    });
  }
  const user = await userModel.create({
    name,
    email,
    passwordHash: await bcrypt.hash(password, 12),
  });
  const accessToken = await createAccessToken(user._id, user.role);
  const refreshToken = await createRefreshToken(user._id, user.role);

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
  });
  await userModel.findByIdAndUpdate(user._id, {
    refreshToken,
  });
  res.status(201).json({
    message: "User registered successfully",
    data: {
      name: user.name,
      email: user.email,
      id: user._id,
    },
    accessToken,
  });
};
export const loginController = async(req,res)=>{
    const {email,password} = req.body;
    const user = await userModel.findOne({
        email
    })
    if(!user){
        return res.status(404).json({
            message:"User not found"
        })
    }
    const isValidPassword = await bcrypt.compare(password,user.passwordHash)
    if(!isValidPassword){
        return res.status(400).json({
            message:"Invalid Email or Password"
        })
    }
    const refreshToken = await createRefreshToken(user._id,user.role);
    const accessToken = await createAccessToken(user._id,user.role);
    await userModel.findByIdAndUpdate(user._id,{
        refreshToken,
    })
    res.cookie("refreshToken",refreshToken,{
        httpOnly:true
    });
    res.status(200).json({
        message:"Login successful",
        data:{
            userId:user._id,
            email:user.email,
            role:user.role
        },
        accessToken
    })
}
export const refresh = async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    return res.status(401).json({
      message: "Refresh Token is required",
    });
  }
   try {
      let decoded = readRefreshToken(refreshToken);

      const { userId, role } = decoded;

      const user = await userModel.findById(userId);

      if (refreshToken != user.refreshToken) {
        await userModel.findOneAndUpdate(user._id, {
          refreshToken: null,
        });
        return res.status(401).json({
          message: "refresh token mismatch",
        });
      }
      const newrefreshToken = await createRefreshToken(user._id, user.role);
      const accessToken = await createAccessToken(user._id, user.role);

      await userModel.findByIdAndUpdate(user._id, {
        newrefreshToken,
      });
      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
      });
      res.status(200).json({
        message: "Token rotated successfully",
        data: {
          userId: user._id,
          email: user.email,
          name: user.name,
          role,
        },
        accessToken,
      });
   } catch (error) {
     return res.status(401).json({
       message: "Invalid refresh Token",
     });
   }
};
export const getMe = async(req,res)=>{
    const {userId,role} = req.user;
    const user = await userModel.findById(userId)
    res.status(200).json({
        message:"User fetched successfully",
        data:{
            userId:user._id,
            name:user.name,
            email:user.email,
        }
    })

}