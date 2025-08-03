const express=require("express")
const app=express()

const mysql=require("mysql2");

const db=mysql.createconnection({
    host:'localhost',
    user:'root',
    password:'Lita12345',
    database:'expenseTracer',
})


app.get("/income",(req,res)=>{

    db.query()

})

