import authRoutes from './routes/authRoutes.js';
import incomeRoutes from './routes/incomeRoutes.js';
import expenseRoutes from './routes/expenseRoutes.js';
import budgetRoutes from './routes/budgetRoutes.js';


import express from "express"
const app=express()
import cors from "cors"

import bcrypt from "bcrypt"

// const mysql=require("mysql2");
app.use(cors())

app.use(express.json())
// const db=mysql.createConnection({
//     host:'localhost',
//     user:'root',
//     password:'Lita12345',
//     database:'expenseTracer'
// })
import jwt from 'jsonwebtoken';
const SECRET = process.env.JWT_SECRET || "budgetapp"; // Keep secret in .env



app.use('/auth',authRoutes);
app.use('/income',incomeRoutes)
app.use('/expense',expenseRoutes)
app.use('/budget',budgetRoutes)


// function verifyToken(req, res, next) {
//   const token = req.headers.authorization?.split(' ')[1]; // Get token from header
//   if (!token) return res.status(401).send('Token required'); // Unauthorized

//   jwt.verify(token, SECRET, (err, user) => {
//     if (err) return res.status(403).send('Invalid token'); // Forbidden
//     req.user = user; // Attach user info from token to req
//     next(); // Continue to route handler
//   });
// }




// app.post("/signup",async(req,res)=>{
//     const {name,email,password}=req.body;

//     const Hashpassword=await bcrypt.hash(password,10);

//     db.query('INSERT INTO users (username,email,password) VALUES (?,?,?)',[name,email,Hashpassword],(err,result)=>{
//         if(err){
//             console.log(err)
//         }
//         res.send("user registered")
//     })



// })

// app.post("/login",(req,res)=>{
//     const {email,password}=req.body;
//     db.query("SELECT * FROM users WHERE email=?",[email],async(err,result)=>{
// if(err || result.length===0){
//    return res.send('invalid mail')
// }
// const valid =await bcrypt.compare(password,result[0].password);
// if(!valid)  return res.send ("Invalid password")

// const token=jwt.sign({id:result[0].id},SECRET,{expiresIn:'1h'});
// res.json({token});
//     })
// })

// app.post("/income/add",(req,res)=>{
// const{date,amount}=req.body;
// const q='INSERT INTO incomelist (date,amount) VALUES (?,?)'
//     db.query(q,[date,amount],(err,result)=>{
//         if(err){
//             console.log(err)
//         }
//         res.send("sucess inserted values in incomeList table")
//     })

// })

// app.get("/income/:month/:year",(req,res)=>{
//     const {month,year}=req.params
//     const{sort,sortDate}=req.query

//     let  q
//     let params
//     if(month==="0" || month==="none"){
//         q="SELECT * FROM incomelist WHERE YEAR(date)=?"
//         params=[year]
//     }
//     else{
//          q="SELECT * FROM incomelist WHERE MONTH(date)=? AND YEAR(date)=?"
//         params=[month,year]
//     }
//    if (sort === "asc" || sort === "desc") {
//     q += ` ORDER BY amount ${sort.toUpperCase()}`;
//   } else if (sortDate === "asc" || sortDate === "desc") {
//     q += ` ORDER BY date ${sortDate.toUpperCase()}`;
//   }

//     db.query(q,params,(err,result)=>{
//         if(err){
//             console.log(err);
//         }
// res.json(result)
//     })
// })

// app.get("/income/total/:month/:year",(req,res)=>{
//     const {month,year}=req.params
// let q;
// let params;
//     if(month==="0"){
//         q="SELECT SUM(amount) as total FROM incomelist WHERE YEAR(date)=?"
// params=[year]
//     }
//     else{
//         q="SELECT SUM(amount) as total FROM incomelist WHERE MONTH(date)=? AND YEAR(date)=?"
// params=[month,year]
//     }

//     db.query(q,params,(err,result)=>{
//         if(err){
//             console.log(err)
//         }
//         res.send(result)
//     })
// })


// app.put("/income/update/:id",(req,res)=>{
//     const {id}=req.params;
//     const {date,amount}=req.body;
//     q="UPDATE incomelist SET date=?, amount=? WHERE id=? "
//     db.query(q,[date,amount,id],(err,result)=>{
//         if(err){
//             console.log(err)
//         }
//         res.send("updated successly")
//     })

// })

// app.delete("/income/delete/:id",(req,res)=>{
//     const {id}=req.params;
//     q="DELETE  FROM incomelist WHERE id=?"
//     db.query(q,id,(err,result)=>{
//         if(err){
//             console.log(err)
//         }
//         res.send("deleted successly")
//     })
// })






// app.post("/expense/add",(req,res)=>{
//     const {date,amount,type}=req.body;
//     const q='INSERT INTO expenselist (date,amount,type) VALUES (?,?,?)'
//     db.query(q,[date,amount,type],(err,result)=>{
//         if(err){
//             console.log(err);
//         }
//         console.log("success full inserted data in expencelist")
//     })
// })

// // app.get("/expense",(req,res)=>{
// //     const q='SELECT * FROM expenselist'
// //     db.query(q,(err,result)=>{
// //         if(err){
// //             console.log(err);
// //         }
// //         res.json(result)
// //     })
// // })


// app.get("/expense/types" ,(req,res)=>{
//     const q="SELECT DISTINCT type from expenselist"

//     db.query(q,(err,result)=>{
//          if(err){
//             console.log(err);
//         }
//         res.send(result)
//     })
// })


// app.get("/expense/:type/:month/:year",(req,res)=>{
//     const {type,month,year}=req.params
// const {sort,sortDate}=req.query
//     let q
//     let params

//     if(type==="all" && month==="0"){
//         q="SELECT * FROM expenselist WHERE YEAR(date)=?"
//         params=[year]
//     }
//     else if(type==="all"){
//         q="SELECT * FROM expenselist WHERE MONTH(date)=? AND YEAR(date)=?"
//         params=[month,year]
//     }
   
//     else if(month==="0" || month==="none"){
//         q="SELECT * FROM expenselist WHERE type=? AND YEAR(date)=?"
//         params=[type,year]
//     }
//     else{
//         q="SELECT * FROM expenselist WHERE type= ? AND MONTH(date)=? AND YEAR(date)=?"
//         params=[type,month,year]
//     }
//       if (sort === "asc" || sort === "desc") {
//     q += ` ORDER BY amount ${sort.toUpperCase()}`;
//   } else if (sortDate === "asc" || sortDate === "desc") {
//     q += ` ORDER BY date ${sortDate.toUpperCase()}`;
//   }
//     db.query(q,params,(err,result)=>{
//         if(err){
//             console.log(err)
//         }
//         res.send(result)
//     })
// })

// // app.get("/expenses/:type/:month/:year",(req,res)=>{
// //     const type=req.params.type;
// //     db.query("SELECT * FROM expenselist WHERE type=?",[type],(err,result)=>{
// //         if(err){
// //             console.log(err)
// //         }
// //         res.send(result)
// //     })
// // })

// app.get("/expense/total/:type/:month/:year",(req,res)=>{
//     const {type,month,year} = req.params
    
//     let q
//     let params
//  if(type==="all" && month==="0"){
//         q="SELECT SUM(amount) AS total FROM expenselist WHERE YEAR(date)=?"
//         params=[year]
//     }

//     else if(type=="all"){
//     q="SELECT SUM(amount) AS total FROM expenselist WHERE MONTH(date)=? AND YEAR(date)=?"
// params=[month,year]
// }
//  else if(month==="0" || month==="none"){
//         q="SELECT SUM(amount) AS total FROM expenselist WHERE type=? AND YEAR(date)=?"
//         params=[type,year]}
//     else {
//  q="SELECT SUM(amount) AS total FROM expenselist WHERE type=? AND MONTH(date)=? AND YEAR(date)=?"
// params=[type,month,year]
//     }


    
//     db.query(q,params,(err,result)=>{
//         if(err){
//             console.log(err);
//         }
//         res.send(result)
//     })
// })


// app.put("/expense/update/:id",(req,res)=>{
//     const {id}=req.params;
// const {date,amount,type}=req.body
//     const q="UPDATE expenselist SET date=?, amount=?, type=? WHERE id=?"
//     db.query(q,[date,amount,type,id],(err,result)=>{
//         if(err){
//             console.log(err)
//         }
//         res.send("updated successfull")
//     })
// })

// app.delete("/expense/delete/:id",(req,res)=>{
//     const {id}=req.params;

//     const q="DELETE FROM expenselist WHERE id=?"
//     db.query(q,id,(err,result)=>{
//         if(err){
//             console.log(err)
//         }
//         res.send("deleted successfully")
//     })
// })


// app.post("/budget/insert",(req,res)=>{
//     const {
//     category,
//     month,
//     year,
//     amount}= req.body;

//     const q= "INSERT INTO budget(category,month,year,amount) VALUES (?,?,?,?)"

//     db.query(q,[category,month,year,amount],(err,result)=>{
//         if(err){
//             console.log(err)
//         }
//         console.log("Inserted succesfully in budget")
//     })
// })

// app.get("/budget/list/:month/:year",(req,res)=>{
//     const {month,year}=req.params;
//     const q = `
// SELECT 
//   b.category,
//   SUM(b.amount) AS budgeted,
//   IFNULL(SUM(e.amount), 0) AS spent,
//   SUM(b.amount) - IFNULL(SUM(e.amount), 0) AS remaining
// FROM budget b
// LEFT JOIN expenselist e 
//   ON b.category = e.type 
//   AND MONTH(e.date) = b.month 
//   AND YEAR(e.date) = b.year
// WHERE b.month = ? AND b.year = ?
// GROUP BY b.category;

// `;


//     db.query(q,[month,year],(err,result)=>{
//         if(err){
//             console.log(err)
//         }
//         res.send(result);
//     })
// })

app.listen(3000,()=>{
    console.log("server is listening")
})