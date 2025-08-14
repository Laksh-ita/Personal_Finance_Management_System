import db  from"../config/db.js";
import jwt from 'jsonwebtoken'
import bcrypt from "bcrypt"
import dotenv from 'dotenv'
dotenv.config()
const SECRET = process.env.JWT_SECRET || "budgetapp"; 
export const signup=async(req,res)=>{
    const {name,email,password}=req.body;

    const Hashpassword=await bcrypt.hash(password,10);

    db.query('INSERT INTO users (username,email,password) VALUES (?,?,?)',[name,email,Hashpassword],(err,result)=>{
        if(err){
            console.log(err)
        }
        res.send("user registered")
    })



}



export const login= async(req,res)=>{
    const {email,password}=req.body;
    db.query("SELECT * FROM users WHERE email=?",[email],async(err,result)=>{
if(err || result.length===0){
   return res.send('invalid mail')
}
const valid =await bcrypt.compare(password,result[0].password);
if(!valid)  return res.send ("Invalid password")

const token=jwt.sign({id:result[0].id},SECRET,{expiresIn:'1d'});
res.json({token});
    })
}