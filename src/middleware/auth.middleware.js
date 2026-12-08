import { readAccessToken } from "../util/auth.util.js";

export const authenticate = (req,res,next)=>{
    const accessToken = req.headers.authorization;
    if(!accessToken){
        return res.status(401).json({
            message:"Access token is not found in headers"
        })
    }
        try {
            let decoded = readAccessToken(accessToken)
            req.user = decoded
            next();
        } catch (error) {
            return res.status(500).json({
                message:"Something went wrong",
                error
            })
        }
}