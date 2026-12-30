import jwt from "jsonwebtoken";

export const authUser = async (req, res, next) => {
   const authHeader = req.headers.authorization;
    const token =
  authHeader && authHeader.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : req.cookies?.token;

    if(!token){
       return res.json({success: false, message: 'Please login again'})
    }
    try {
      const tokenVerify = jwt.verify(token, process.env.JWT_SECRET_KEY)
        
      req.user = tokenVerify.id
      
    } catch (error) {
        return res.json({success: false, message: error.message})
    }
    next()
}