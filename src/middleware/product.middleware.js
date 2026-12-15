export const checkSeller = (req,res,next)=>{
    const isSeller = req.user.role;
    if(isSeller !== "seller"){
        return res.status(403).json({
            message:"User is not authorized to prepare this task"
        })
    }
    next()
}
export const parseRequires = (req, res, next) => {
    
    req.body?.sizes && (req.body.sizes = JSON.parse(req.body.sizes));
    req.body?.price && (req.body.price = JSON.parse(req.body.price));
    next();
  }