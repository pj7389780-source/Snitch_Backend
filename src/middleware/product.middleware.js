export const checkSeller = (req,res,next)=>{
    const isSeller = req.user.role;
    if(isSeller !== "seller"){
        return res.status(403).json({
            message:"User is not authorized to prepare this task"
        })
    }
    next()
}