import db from "../config/db.js";

export const insertBudget=(req,res)=>{
    const {
    category,
    month,
    year,
    amount}= req.body;

    const q= "INSERT INTO budget(category,month,year,amount) VALUES (?,?,?,?)"

    db.query(q,[category,month,year,amount],(err,result)=>{
        if(err){
            console.log(err)
        }
        console.log("Inserted succesfully in budget")
    })
}

export const getBudget=(req,res)=>{
    const {month,year}=req.params;
    const q = `
SELECT 
  b.category,
  SUM(b.amount) AS budgeted,
  IFNULL(SUM(e.amount), 0) AS spent,
  SUM(b.amount) - IFNULL(SUM(e.amount), 0) AS remaining
FROM budget b
LEFT JOIN expenselist e 
  ON b.category = e.type 
  AND MONTH(e.date) = b.month 
  AND YEAR(e.date) = b.year
WHERE b.month = ? AND b.year = ?
GROUP BY b.category;

`;


    db.query(q,[month,year],(err,result)=>{
        if(err){
            console.log(err)
        }
        res.send(result);
    })
}

export const updateBudget=()=>{
    const{amount}=req.body
    const {category}=req.query.category

    const q=`UPDATE budget SET amount=? WHERE category=?`

    db.query(q,[amount,category],(err,result)=>{
        if(err){
            console.log(err)

        }
        console.log("budget updated")
        res.send(result);
    })
}