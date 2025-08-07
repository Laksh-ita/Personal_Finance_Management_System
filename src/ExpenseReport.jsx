import { useState,useEffect } from 'react';
import axios from 'axios';


function ExpenseReport() {
  const [sortType, setSortType] = useState("none");
  const [type,setType] =useState("all");
  const [types,setTypes]=useState([])
const [expenseList, setExpenseList] = useState([]);
const [total,setTotal]=useState(0);

const [month,setMonth]=useState("0");
const [year,setYear]=useState("2025");
const [sort,setSort] =useState("none")
const [sortDate, setSortDate]=useState("none")


const [edit,setEdit]=useState(false)

const [udate,setUDate]=useState("")
const [uamount,setUAmount]=useState("")
const [utype,setUType]=useState("")



useEffect(()=>{
  axios.get("http://localhost:3000/expense-types")
  .then(res=>
    setTypes(res.data.map(item=>item.type)))
    .catch(err=> console.log(err));

},[])
useEffect(()=>{
  fetchExpenses()
},[type,month,year,sort,sortDate])
const fetchExpenses = () => {
const url = `http://localhost:3000/expenses/${type}/${month}/${year}?sort=${sort}&sortDate=${sortDate}`;

  axios.get(url)
  .then(res=>setExpenseList(res.data))
  .catch(err=> console.log)
}
// useEffect(() => {
//   axios
//     .get(`http://localhost:3000/expense/sort/${month}/${year}`)
//     .then((res) => {
//     setExpenseList(res.data);
//     })
//     .catch((err) => console.error("Monthly data fetch error:", err));
// }, [month, year]);

useEffect(()=>{

  const url = `http://localhost:3000/expense/total/${type}/${month}/${year}`
axios.get(url)
  .then(res=>setTotal(res.data[0].total))
  .catch(err=>console.log(err))

})

const handleEdit = (item) => {
  setEdit(item.id);
  setUDate(item.date.slice(0, 10));       // Trim to "YYYY-MM-DD"
  setUAmount(item.amount);
  setUType(item.type);
};

const handleSave= async(id)=>{
  try{
  await axios.put(`http://localhost:3000/expense/update/${id}`,{
    date:udate,
    amount:Number(uamount),
    type:(utype)
  })
fetchExpenses()
  setEdit(null)
}catch(err){
  console.log(err)
}
}

const handleDelete=async(id)=>{
  try{
   await axios.delete(`http://localhost:3000/expense/delete/${id}`)

   fetchExpenses()
  }
catch(err){
  console.log(err)
}
}
// useEffect(()=>{
// const fetchExpenseList=async()=>{
//   try{
//     const res=await axios.get("http://localhost:3000/expense")
//     setExpenseList(res.data);
//   }
//   catch(err){
//     console.log(err)
//   }
// }; fetchExpenseList()
// },[])
return (
    <div>
      <h2>📉 Expense Report</h2>
      {/* <label>Sort By: </label>
      <select onChange={(e) => setSortType(e.target.value)} value={sortType}>
        <option value="none">None</option>
        <option value="amount">Amount</option>
        <option value="date">Date</option>
      </select> */}
<label>Month:</label>
<select value={month} onChange={e=>setMonth(e.target.value)}>
  <option value="0">None</option>
  <option value="01">January</option>
  <option value="02">February</option>
  <option value="03">March</option>
  <option value="04">April</option>
  <option value="05">May</option>
  <option value="06">June</option>
  <option value="07">July</option>
  <option value="08">August</option>
  <option value="09">September</option>
  <option value="10">October</option>
  <option value="11">November</option>
  <option value="12">December</option>
</select>

<label>Year:</label>
<input type="text" value={year} onChange={e=> setYear(e.target.value)} />



 <label>Filter by Type: </label>
      <select value={type} onChange={e => setType(e.target.value)}>
        <option value="all">All</option>
        {types.map((t, i) => (
          <option key={i} value={t}>{t}</option>
        ))}
      </select>
      <ul>

<label>Filter amount</label>
<select value={sort} onChange={e=>setSort(e.target.value)} disabled={sortDate!="none"}>
  <option value="none">None</option>
  <option value="asc">Amount:Low to High</option>
    <option value="desc">Amount:High to Low</option>
</select>
or
<label>Filter date</label>
<select value={sortDate} onChange={e=>setSortDate(e.target.value)} disabled={sort!="none"}>
  <option value="none">None</option>
  <option value="asc">Date:Low to High</option>
    <option value="desc">Date:High to Low</option>
</select>


        {expenseList.map((item, i) => (
          <li key={item.id}>
            {edit===item.id?<div><input type="date" value={udate} onChange={(e)=>setUDate(e.target.value)}></input> 
            <input type="number" value={uamount} onChange={(e)=>setUAmount(e.target.value)}></input> 
            <input type="text" value={utype} onChange={(e)=>setUType(e.target.value)}></input> 

            <button onClick={()=>handleSave(item.id)}>Save</button>
            </div>:<div><p>Date: {item.date.slice(0,10)} — Amount: ₹{item.amount} — Type: {item.type}</p>
            <button onClick={()=>handleEdit(item)}>Edit</button> 
            <button onClick={()=>handleDelete(item.id)}>Delete</button>
            </div>}
           
            
          </li>
        ))}
      </ul>
      <p>Total is :₹{total}</p>
    </div>
  );
}

export default ExpenseReport;