function roleMiddleware(...roles){
    return(req,res,next)=>{
        const role = req.user.role
        if(!role)
        {
            return res.status(401).json({message:"UnAuthorized"})
        }
        const included = roles.includes(role)
        if(!included)
        {
            return res.status(403).json({message:"Access Denied"})
        }
        next()
        
    }
}
module.exports={roleMiddleware}