import { useState,useEffect} from 'react';
import axios from 'axios';
// import { useLocation } from 'react-router-dom';
import "./ExpenseReport.scss"
function IncomeReport() {

    const token = localStorage.getItem("token");
  const [sortType, setSortType] = useState("none");
const [incomeList,setIncomeList]=useState([])

const [month,setMonth]=useState("0")
const [year,setYear]=useState("2026")

const[sort,setSort]=useState("none")
const[sortDate,setSortDate]=useState("none")

const [total,setTotal]=useState(0)

const[editId, setEditId]=useState(null)

const [udate,setUDate]=useState("")
const [uamount,setUAmount]=useState("")
  const fenchIncomeList=async()=>{
    try{
      const res=await axios.get(`http://localhost:3000/income/${month}/${year}?sort=${sort}&sortDate=${sortDate}`,

         {
headers:{
  Authorization:`Bearer ${token}`
}
  }
      )
      setIncomeList(res.data);
    }catch(err){
      console.log(err);
    }

  }
useEffect(()=>{

  fenchIncomeList()
},[month,year,sort,sortDate])

useEffect(()=>{
  axios.get(`http://localhost:3000/income/total/${month}/${year}`,
     {
headers:{
  Authorization:`Bearer ${token}`
}
  }

  )
  .then(res=>setTotal(res.data[0].total))
  .catch(err=>console.log(err))
})

const handleEdit=(item)=>{
  setEditId(item.id)
 setUDate(
    new Date(item.date)
      .toLocaleDateString("en-CA")
  );
  setUAmount(item.amount)
}
const handleSave=async(id)=>{
  try{
    await axios.put(`http://localhost:3000/income/update/${id}`,
      {
        date:udate,
        amount:Number(uamount)
      },
       {
headers:{
  Authorization:`Bearer ${token}`
}
  }
    )
     fenchIncomeList()
     setEditId(null)
  }
  catch(err){
    console.log(err)
  }
}

const handleDelete= async(id)=>{
    try{
      await axios.delete(`http://localhost:3000/income/delete/${id}`,
         {
headers:{
  Authorization:`Bearer ${token}`
}
  }
      )
      fenchIncomeList()

    }

    catch(err){
      console.log(err)
    }
}

  return (
    <div className='container'>
      <div>
        <h3>Incomes</h3>
   <div className='sort'>
    <div>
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
</div>

<div>
<label>Year:</label>
<input type="text" value={year} onChange={e=> setYear(e.target.value)} />
</div>

<div>
<label>Filter by amount:</label>
<select value={sort} onChange={e=>setSort(e.target.value)} disabled={sortDate!="none"}>
  <option value="none">None</option>
  <option value="asc">Amount:Low to High</option>
    <option value="desc">Amount:High to Low</option>
</select>
</div>

<div>
<label>Filter by date:</label>
<select value={sortDate} onChange={e=>setSortDate(e.target.value)} disabled={sort!="none"}>
  <option value="none">None</option>
  <option value="asc">Date:Low to High</option>
    <option value="desc">Date:High to Low</option>
</select>
</div>

</div>
{/* <div className='list'> 
  <div className='tableHeader'>
    <span>Date</span>
    <span>Amount</span>

    <span>Actions</span>
  </div>
      <ul>
        {incomeList.map((item, i) => (
         <li key={item.id}>
            {editId===item.id?<div className='optionedit'><input type="date" value={udate} onChange={(e)=>setUDate(e.target.value)}></input> 
            <input type="number" value={uamount} onChange={(e)=>setUAmount(e.target.value)}></input> 
            <button onClick={()=>handleSave(item.id)}>Save</button>
            </div>:<div className='item'><p>Date: {item.date.slice(0,10)} — Amount: ₹{item.amount}</p>
            <div>
            <button onClick={()=>handleEdit(item)}>Edit</button> 
            <button onClick={()=>handleDelete(item.id)}>Delete</button>
            </div>
            </div>}
           
            
          </li>
        ))}
      </ul>
  </div> */}

  <div className='list'> 
  <div className='tableHeader income-header'>
    
    <span>Date</span>
    <span>Amount</span>
    <span>Actions</span>
  </div>

  <ul>
    {incomeList.map((item) => (
      <li key={item.id}>
        {editId === item.id ? (
          <div className='optionedit'>
            <input type="date" value={udate} onChange={(e) => setUDate(e.target.value)} />
            <input type="number" value={uamount} onChange={(e) => setUAmount(e.target.value)} />
            <button onClick={() => handleSave(item.id)}>Save</button>
          </div>
        ) : (
          <div className="item itemincome">
            <span> {new Date(item.date)
                .toLocaleDateString("en-GB")
                .replace(/\//g, "-")}</span>
            <span>₹{item.amount}</span>
            <div>
              <button onClick={() => handleEdit(item)}>Edit</button>
              <button onClick={() => handleDelete(item.id)}>Delete</button>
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
  Total Amount: <span style={{ color: "green" }}>₹{total}</span>
</p>
      </div>
    </div>
  );
}

export default IncomeReport;
