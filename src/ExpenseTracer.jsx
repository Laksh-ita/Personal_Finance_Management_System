import { useState,useEffect } from 'react';
import axios from 'axios'

function ExpenseTracer(){
const [totalIncome,setTotalIncome]=useState("")
const [income, setIncome] = useState(0);

const [incomeDate ,setIncomeDate]=useState("")

const [expense,setExpense] =useState("");
const [totalExpense, setTotalExpense] = useState(() => {
    return Number(localStorage.getItem("totalExpenseValue")) || 0;
  });

const [expenseDate,setExpenseDate]=useState("")
const [expenseType,setExpenseType]=useState("")
const [left, setLeft] = useState(0);
// const handleIncomeDate=(e)=>{
//   setIncomeDate(e.target.value)
// }
// const handleIncomeInput=(e)=>{
//   setTotalIncome(e.target.value);
// }


  
  

const handleIncomeAdd= async()=>{
  try{
    await axios.post("http://localhost:3000/income",{
      date:incomeDate,
      amount:Number(totalIncome)
    })
    // setIncome((prev)=>prev+Number(totalIncome))
  // setLeft((prev)=>prev+Number(totalIncome))

  setTotalIncome("")
  setIncomeDate("")
  }

  catch(err){
console.log(err)
  }


  

}
const total={};
// const handleExpenseInput=(e)=>{
// setExpense(e.target.value)

// }

// const handleExpenseDate=(e)=>{
//   setExpenseDate(e.target.value)
// }

// const handleExpenseType=(e)=>{
//   setExpenseType(e.target.value)
// }


const handleExpenseAdd= async()=>{
try {
  await axios.post("http://localhost:3000/expense",{
    date:expenseDate,
    amount:Number(expense),
    type:expenseType

  })
  // setTotalExpense((prev)=>prev+Number(expense))
  //  setLeft((prev)=>prev-Number(expense))

  setExpense("");        
setExpenseDate("");
setExpenseType("");


}catch(err){
  console.log(err);
}

  
}
 return (
    <>
      <h2>📊 Dashboard</h2>
      <p>💰 Total Income: ₹{income}</p>
      <p>💸 Total Expense: ₹{totalExpense}</p>
      <p>🧾 Amount Left: ₹{left}</p>

      <hr />
      <h3>Add Income</h3>
      <input type="date" value={incomeDate} onChange={(e) => setIncomeDate(e.target.value)} />
      <input type="number" value={totalIncome} onChange={(e) => setTotalIncome(e.target.value)} />
      <button onClick={handleIncomeAdd}>Add Income</button>

      <h3>Add Expense</h3>
      <input type="date" value={expenseDate} onChange={(e) => setExpenseDate(e.target.value)} />
      <input type="number" value={expense} onChange={(e) => setExpense(e.target.value)} />
      <input type="text" placeholder="Expense Type" value={expenseType} onChange={(e) => setExpenseType(e.target.value)} />
      <button onClick={handleExpenseAdd}>Add Expense</button>

    
    </>
  );
}

export default ExpenseTracer;
