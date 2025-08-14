import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config()
const SECRET=process.env.JWT_SECRET;

export const verifyToken=(req,res,next)=>{
    const authHeader=req.headers.authorization;

    if(!authHeader) return res.status(401).json({message:"No token provided"})

        const token=authHeader.split(" ")[1];
        jwt.verify(token,SECRET,(err,user)=>{
            if(err) return res.status(403).json({message:"invalid token"})

            req.user=user;
            next();
        })
}