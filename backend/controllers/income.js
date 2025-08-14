import db from "../config/db.js";

export const addIncome=(req,res)=>{
const{date,amount}=req.body;
const user_id=req.user.id;
const q='INSERT INTO incomelist (date,amount,user_id) VALUES (?,?,?)'
    db.query(q,[date,amount,user_id],(err,result)=>{
        if(err){
            console.log(err)
        }
        res.send("sucess inserted values in incomeList table")
    })

}


export const getIncome =(req,res)=>{
    const {month,year}=req.params
    const{sort,sortDate}=req.query
    const user_id=req.user.id;
    let  q
    let params
    if(month==="0" || month==="none"){
        q="SELECT * FROM incomelist WHERE YEAR(date)=? AND user_id=?"
        params=[year,user_id]
    }
    else{
         q="SELECT * FROM incomelist WHERE MONTH(date)=? AND YEAR(date)=? AND user_id=?"
        params=[month,year,user_id]
    }
   if (sort === "asc" || sort === "desc") {
    q += ` ORDER BY amount ${sort.toUpperCase()}`;
  } else if (sortDate === "asc" || sortDate === "desc") {
    q += ` ORDER BY date ${sortDate.toUpperCase()}`;
  }

    db.query(q,params,(err,result)=>{
        if(err){
            console.log(err);
        }
res.json(result)
    })
}


export const getTotalIncome = (req,res)=>{
    const {month,year}=req.params
    const user_id=req.user.id;
let q;
let params;
    if(month==="0"){
        q="SELECT SUM(amount) as total FROM incomelist WHERE YEAR(date)=? AND user_id=?"
params=[year,user_id]
    }
    else{
        q="SELECT SUM(amount) as total FROM incomelist WHERE MONTH(date)=? AND YEAR(date)=? AND user_id=?"
params=[month,year,user_id]
    }

    db.query(q,params,(err,result)=>{
        if(err){
            console.log(err)
        }
        res.send(result)
    })
}

export const updateIncome=(req,res)=>{
    const {id}=req.params;
    const {date,amount}=req.body;
    const user_id=req.user.id;
   const q="UPDATE incomelist SET date=?, amount=? WHERE id=? AND user_id=? "
    db.query(q,[date,amount,id,user_id],(err,result)=>{
        if(err){
            console.log(err)
        }
        res.send("updated successly")
    })

}

export const deleteIncome=(req,res)=>{
    const {id}=req.params;
    const user_id=req.user.id
   const q="DELETE  FROM incomelist WHERE id=? AND user_id=?"
    db.query(q,[id,user_id],(err,result)=>{
        if(err){
            console.log(err)
        }
        res.send("deleted successly")
    })
}