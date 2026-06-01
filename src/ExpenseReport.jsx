import { useState,useEffect } from 'react';
import axios from 'axios';
import "./ExpenseReport.scss";

function ExpenseReport() {
    const token = localStorage.getItem("token");
  const [sortType, setSortType] = useState("none");
  const [type,setType] =useState("all");
  const [types,setTypes]=useState([])
const [expenseList, setExpenseList] = useState([]);
const [total,setTotal]=useState(0);

const [month,setMonth]=useState("0");
const [year,setYear]=useState("2026");
const [sort,setSort] =useState("none")
const [sortDate, setSortDate]=useState("none")


const [edit,setEdit]=useState(false)

const [udate,setUDate]=useState("")
const [uamount,setUAmount]=useState("")
const [utype,setUType]=useState("")



useEffect(()=>{
  axios.get("http://localhost:3000/expense/types",
     {
headers:{
  Authorization:`Bearer ${token}`
}
  }
  )
  .then(res=>
    setTypes(res.data.map(item=>item.type)))
    .catch(err=> console.log(err));

},[])
useEffect(()=>{
  fetchExpenses()
},[type,month,year,sort,sortDate])
const fetchExpenses = () => {
const url = `http://localhost:3000/expense/${type}/${month}/${year}?sort=${sort}&sortDate=${sortDate}`;

  axios.get(url,
     {
headers:{
  Authorization:`Bearer ${token}`
}
  }
  )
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
axios.get(url, {
headers:{
  Authorization:`Bearer ${token}`
}
  })
  .then(res=>setTotal(res.data[0].total))
  .catch(err=>console.log(err))

})

const handleEdit = (item) => {
  setEdit(item.id);
  // setUDate(item.date.slice(0, 10));       // Trim to "YYYY-MM-DD"
   setUDate(
    new Date(item.date)
      .toLocaleDateString("en-CA")
  );
  setUAmount(item.amount);
  setUType(item.type);
};

const handleSave= async(id)=>{
  try{
  await axios.put(`http://localhost:3000/expense/update/${id}`,{
    date:udate,
    amount:Number(uamount),
    type:(utype)
  }, {
headers:{
  Authorization:`Bearer ${token}`
}
  }
)
fetchExpenses()
  setEdit(null)
}catch(err){
  console.log(err)
}
}

const handleDelete=async(id)=>{
  try{
   await axios.delete(`http://localhost:3000/expense/delete/${id}`, {
headers:{
  Authorization:`Bearer ${token}`
}
  })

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
  <>
    <div className='container'>
      <div>

     <h3>Expenses</h3>
      {/* <h2>📉 Expense Report</h2> */}
     
<div className='sort' >
  <div>
<label>Month: </label>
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
</div>

<div>
<label>Year: </label>
<input type="text" value={year} onChange={e=> setYear(e.target.value)} />

</div>

<div>
 <label>Filter by Type: </label>
      <select value={type} onChange={e => setType(e.target.value)}>
        <option value="all">All</option>
        {types.map((t, i) => (
          <option key={i} value={t}>{t}</option>
        ))}
      </select>
   </div>  
<div>
<label>Filter by amount: </label>
<select value={sort} onChange={e=>setSort(e.target.value)} disabled={sortDate!="none"}>
  <option value="none">None</option>
  <option value="asc">Amount:Low to High</option>
    <option value="desc">Amount:High to Low</option>
</select>

</div>

<div>
<label>Filter by date: </label>
<select value={sortDate} onChange={e=>setSortDate(e.target.value)} disabled={sort!="none"}>
  <option value="none">None</option>
  <option value="asc">Date:Low to High</option>
    <option value="desc">Date:High to Low</option>
</select>

</div>


</div>
{/* <div className='list'>
  <ul>
        {expenseList.map((item, i) => (
          <li key={item.id}>
            {edit===item.id?<div className='optionedit'><input type="date" value={udate} onChange={(e)=>setUDate(new Date(item.date).toISOString().split("T")[0])}></input> 
            <input type="number" value={uamount} onChange={(e)=>setUAmount(e.target.value)}></input> 
            <input type="text" value={utype} onChange={(e)=>setUType(e.target.value)}></input> 

            <button onClick={()=>handleSave(item.id)}>Save</button>
            </div>:<div className='item'><p>Date: {new Date(item.date).toLocaleDateString("en-GB").replace(/\//g, "-")} — Amount: ₹{item.amount} — Type: {item.type}</p>
              <div>
            <button onClick={()=>handleEdit(item)}>Edit</button> 
            <button onClick={()=>handleDelete(item.id)}>Delete</button>
</div>            </div>}
           
            
          </li>
        ))}
      </ul>
      </div> */}

      <div className='list'>

  <div className='tableHeader'>
    <span>Date</span>
    <span>Amount</span>
    <span>Type</span>
    <span>Actions</span>
  </div>

  <ul>
    {expenseList.map((item) => (
      <li key={item.id}>
        {edit === item.id ? (
          <div className='optionedit'>
            <input
              type="date"
              value={udate}
              onChange={(e) => setUDate(e.target.value)}
            />

            <input
              type="number"
              value={uamount}
              onChange={(e) => setUAmount(e.target.value)}
            />

            <input
              type="text"
              value={utype}
              onChange={(e) => setUType(e.target.value)}
            />

            <button onClick={() => handleSave(item.id)}>
              Save
            </button>
          </div>
        ) : (
          <div className='item itemexpense'>

            <span>
              {new Date(item.date)
                .toLocaleDateString("en-GB")
                .replace(/\//g, "-")}
            </span>

            <span>₹{item.amount}</span>

            <span>{item.type}</span>

            <div>
              <button onClick={() => handleEdit(item)}>
                Edit
              </button>

              <button onClick={() => handleDelete(item.id)}>
                Delete
              </button>
            </div>

          </div>
        )}
      </li>
    ))}
  </ul>

</div>

      </div>
     
      <div className='total'>
        
     <p>
  Total Amount: <span style={{ color: "red" }}>₹{total}</span>
</p>
      </div>
      
      </div>
    </>
  );
}

export default ExpenseReport;