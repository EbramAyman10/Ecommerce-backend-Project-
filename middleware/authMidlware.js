const jwt = require("jsonwebtoken")
function authMiddleware(req,res,next){
    const auth = req.headers.authorization
    if(!auth)
    {
        return res.status(401).json({message:"Unauthorized1"})
    }
    const token = auth.split(" ")[1]
    if(!token)
    { 
        return res.status(401).json({message:"Unauthorized2"})
    }
    try{
        const userData = jwt.verify(token,"secret_123")
        req.user = userData
        next()
    }
    catch(error){
        return res.status(401).json({message:"Invalid Token"})
    }
}
module.exports={authMiddleware}