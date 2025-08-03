import { useState,useEffect } from 'react';

function ExpenseTracer(){
const [totalIncome,setTotalIncome]=useState("")
const [income, setIncome] = useState(() => {
    return Number(localStorage.getItem("totalIncomeValue")) || 0;
  });
const [incomeList,setIncomeList]=useState(() => {
    return JSON.parse(localStorage.getItem("incomeList")) || [];
  })
const [incomeDate ,setIncomeDate]=useState("")

const [expense,setExpense] =useState("");
const [totalExpense, setTotalExpense] = useState(() => {
    return Number(localStorage.getItem("totalExpenseValue")) || 0;
  });
const [expenseList, setExpenseList] = useState(() => {
    return JSON.parse(localStorage.getItem("expenseList")) || [];
  });
const [expenseDate,setExpenseDate]=useState("")
const [expenseType,setExpenseType]=useState("")
const [left, setLeft] = useState(() => {
    return Number(localStorage.getItem("leftValue")) || 0;
  });
const handleIncomeDate=(e)=>{
  setIncomeDate(e.target.value)
}
const handleIncomeInput=(e)=>{
  setTotalIncome(e.target.value);
}
useEffect(() => {
    localStorage.setItem("incomeList", JSON.stringify(incomeList));
    localStorage.setItem("totalIncomeValue", income);
  }, [incomeList, income]);

  useEffect(() => {
    localStorage.setItem("expenseList", JSON.stringify(expenseList));
    localStorage.setItem("totalExpenseValue", totalExpense);
  }, [expenseList, totalExpense]);

  useEffect(() => {
    localStorage.setItem("leftValue", left);
  }, [left]);


const handleIncomeAdd=()=>{
  
  setIncome((prev)=>prev+Number(totalIncome))
  setLeft((prev)=>prev+Number(totalIncome))
  setIncomeList((prev)=>[...prev,{date:incomeDate,amount:totalIncome}])
  setTotalIncome("")
  setIncomeDate("")

}
const total={};
const handleExpenseInput=(e)=>{
setExpense(e.target.value)

}

const handleExpenseDate=(e)=>{
  setExpenseDate(e.target.value)
}

const handleExpenseType=(e)=>{
  setExpenseType(e.target.value)
}


const handleExpenseAdd=()=>{
  setTotalExpense((prev)=>prev+Number(expense))
   setLeft((prev)=>prev-Number(expense))
setExpenseList((prev)=>[...prev,{date:expenseDate,amount:expense,type:expenseType}])
  setExpense("")
 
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
