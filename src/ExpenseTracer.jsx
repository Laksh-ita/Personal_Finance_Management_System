import { useState,useEffect } from 'react';
import axios from 'axios'
import "./ExpenseTracer.scss";

function ExpenseTracer(){
const [totalIncome,setTotalIncome]=useState("")
const [income, setIncome] = useState(0);
const today = new Date().toISOString().split('T')[0];
const [incomeDate ,setIncomeDate]=useState(today);

const [expense,setExpense] =useState("");
const [totalExpense, setTotalExpense] = useState(() => {
    return Number(localStorage.getItem("totalExpenseValue")) || 0;
  });

const [expenseDate,setExpenseDate]=useState(today)
const [expenseType,setExpenseType]=useState("")
const [left, setLeft] = useState(0);
// const handleIncomeDate=(e)=>{
//   setIncomeDate(e.target.value)
// }
// const handleIncomeInput=(e)=>{
//   setTotalIncome(e.target.value);
// }


  
  const token = localStorage.getItem("token");

const handleIncomeAdd= async()=>{
  try{
    await axios.post("http://localhost:3000/income/add",{
      date:incomeDate,
      amount:Number(totalIncome)
    },
  {
headers:{
  Authorization:`Bearer ${token}`
}
  }
  
  )
    // setIncome((prev)=>prev+Number(totalIncome))
  // setLeft((prev)=>prev+Number(totalIncome))

  setTotalIncome("")
  setIncomeDate(today)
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
  await axios.post("http://localhost:3000/expense/add",{
    date:expenseDate,
    amount:Number(expense),
    type:expenseType

  },
 {
headers:{
  Authorization:`Bearer ${token}`
}
  }
)
  // setTotalExpense((prev)=>prev+Number(expense))
  //  setLeft((prev)=>prev-Number(expense))

  setExpense("");        
setExpenseDate(today);
setExpenseType("");


}catch(err){
  console.log(err);
}

  
}
 return (
    <>
 
    <div className='containerr'>
   <div>
      {/* <h2>📊 Dashboard</h2>
      <p>💰 Total Income: ₹{income}</p>
      <p>💸 Total Expense: ₹{totalExpense}</p>
      <p>🧾 Amount Left: ₹{left}</p>

      <hr /> */}
      <div >
      <h3>Add Income</h3>
      {/* <div className='AddIncome'> */}
        <form className='AddIncome' onSubmit={handleIncomeAdd}>
      <input type="date" value={incomeDate} onChange={(e) => setIncomeDate(e.target.value)} />
      <input type="number" placeholder="Amount" required value={totalIncome} onChange={(e) => setTotalIncome(e.target.value)} required />
      <button type='submit'>Add Income</button>
      {/* </div> */} </form>
</div>
<div>
      <h3>Add Expense</h3>
      <form className='AddIncome' onSubmit={handleExpenseAdd}>
      <input type="date" value={expenseDate} onChange={(e) => setExpenseDate(e.target.value)} />
      <input type="number" placeholder='Amount' value={expense} onChange={(e) => setExpense(e.target.value)} required />
      <input type="text" placeholder="Expense Type" value={expenseType} onChange={(e) => setExpenseType(e.target.value)} required/>
      <button type="submit" id="addexpensebutton">Add Expense</button>
      </form>

    </div>
    </div>
</div>
    
    </>
  );
}

export default ExpenseTracer;
