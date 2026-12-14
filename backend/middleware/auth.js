const jwt = require("jsonwebtoken")
const authenticate = async(req,res,next)=>{
    try {
        const token = req.headers.authorization.split(' ')[1];
        if(!token) return res.status(403).json({success:false,message:"Token not Provided"});
        
        const decoded = await jwt.verify(token,process.env.JWT_SECRET);
        
        req.user = decoded;
        next();
    
    } catch (error) {
         console.log(error.message);

    return res.status(401).json({
      message: "Invalid or expired token.",
    });
    }
}

const authorize =(...roles)=>{
    return(req,res,next)=>{
        if(!roles.includes(req.user.role)){
            res.status(403).json({message:"Access Denied"});
        }
    }
}

module.exports = {authenticate,authorize}