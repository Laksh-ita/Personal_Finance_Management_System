import db from "../config/db.js";

export const addExpense=(req,res)=>{
    const {date,amount,type}=req.body;
    const user_id=req.user.id
    const q='INSERT INTO expenselist (date,amount,type,user_id) VALUES (?,?,?,?)'
    db.query(q,[date,amount,type,user_id],(err,result)=>{
        if(err){
            console.log(err);
        }
        console.log("success full inserted data in expencelist")
    })
}

export const type_expense=(req,res)=>{
    const q="SELECT DISTINCT type from expenselist WHERE user_id=?"
const user_id=req.user.id
    db.query(q,[user_id],(err,result)=>{
         if(err){
            console.log(err);
        }
        res.send(result)
    })
}


export const getExpense=(req,res)=>{
    const {type,month,year}=req.params
const {sort,sortDate}=req.query
const user_id=req.user.id
    let q
    let params

    if(type==="all" && month==="0"){
        q="SELECT * FROM expenselist WHERE YEAR(date)=? AND user_id=?"
        params=[year,user_id]
    }
    else if(type==="all"){
        q="SELECT * FROM expenselist WHERE MONTH(date)=? AND YEAR(date)=? AND user_id=?"
        params=[month,year,user_id]
    }
   
    else if(month==="0" || month==="none"){
        q="SELECT * FROM expenselist WHERE type=? AND YEAR(date)=? AND user_id=?"
        params=[type,year],user_id
    }
    else{
        q="SELECT * FROM expenselist WHERE type= ? AND MONTH(date)=? AND YEAR(date)=? AND user_id=?"
        params=[type,month,year,user_id]
    }
      if (sort === "asc" || sort === "desc") {
    q += ` ORDER BY amount ${sort.toUpperCase()}`;
  } else if (sortDate === "asc" || sortDate === "desc") {
    q += ` ORDER BY date ${sortDate.toUpperCase()}`;
  }
    db.query(q,params,(err,result)=>{
        if(err){
            console.log(err)
        }
        res.send(result)
    })
}

export const getTotalExpense=(req,res)=>{
    const {type,month,year} = req.params
    const user_id=req.user.id
    
    let q
    let params
 if(type==="all" && month==="0"){
        q="SELECT SUM(amount) AS total FROM expenselist WHERE YEAR(date)=? AND user_id=?"
        params=[year,user_id]
    }

    else if(type=="all"){
    q="SELECT SUM(amount) AS total FROM expenselist WHERE MONTH(date)=? AND YEAR(date)=? AND user_id=?"
params=[month,year,user_id]
}
 else if(month==="0" || month==="none"){
        q="SELECT SUM(amount) AS total FROM expenselist WHERE type=? AND YEAR(date)=? AND user_id=?"
        params=[type,year,user_id]}
    else {
 q="SELECT SUM(amount) AS total FROM expenselist WHERE type=? AND MONTH(date)=? AND YEAR(date)=? AND user_id=?"
params=[type,month,year,user_id]
    }


    
    db.query(q,params,(err,result)=>{
        if(err){
            console.log(err);
        }
        res.send(result)
    })
}


export const updateExpense=(req,res)=>{
    const {id}=req.params;
const {date,amount,type}=req.body
const user_id=req.user.id
    const q="UPDATE expenselist SET date=?, amount=?, type=? WHERE id=? AND user_id=?"
    db.query(q,[date,amount,type,id,user_id],(err,result)=>{
        if(err){
            console.log(err)
        }
        res.send("updated successfull")
    })
}


export const deleteExpense=(req,res)=>{
    const {id}=req.params;
const user_id=req.user.id
    const q="DELETE FROM expenselist WHERE id=? AND user_id=?"
    db.query(q,[id,user_id],(err,result)=>{
        if(err){
            console.log(err)
        }
        res.send("deleted successfully")
    })
}