import { useState,useEffect} from 'react';
import axios from 'axios';
// import { useLocation } from 'react-router-dom';

function IncomeReport() {
  const [sortType, setSortType] = useState("none");
const [incomeList,setIncomeList]=useState([])

const [month,setMonth]=useState("0")
const [year,setYear]=useState("2025")

const[sort,setSort]=useState("none")
const[sortDate,setSortDate]=useState("none")

const [total,setTotal]=useState(0)

const[editId, setEditId]=useState(null)

const [udate,setUDate]=useState("")
const [uamount,setUAmount]=useState("")
  const fenchIncomeList=async()=>{
    try{
      const res=await axios.get(`http://localhost:3000/income/${month}/${year}?sort=${sort}&sortDate=${sortDate}`)
      setIncomeList(res.data);
    }catch(err){
      console.log(err);
    }

  }
useEffect(()=>{

  fenchIncomeList()
},[month,year,sort,sortDate])

useEffect(()=>{
  axios.get(`http://localhost:3000/income/total/${month}/${year}`)
  .then(res=>setTotal(res.data[0].total))
  .catch(err=>console.log(err))
})

const handleEdit=(item)=>{
  setEditId(item.id)
  setUDate(item.date.slice(0, 10))
  setUAmount(item.amount)
}
const handleSave=async(id)=>{
  try{
    await axios.put(`http://localhost:3000/income/update/${id}`,
      {
        date:udate,
        amount:Number(uamount)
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
      await axios.delete(`http://localhost:3000/income/delete/${id}`)
      fenchIncomeList()

    }

    catch(err){
      console.log(err)
    }
}

  return (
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

<label>Year:</label>
<input type="text" value={year} onChange={e=> setYear(e.target.value)} />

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


      <ul>
        {incomeList.map((item, i) => (
         <li key={item.id}>
            {editId===item.id?<div><input type="date" value={udate} onChange={(e)=>setUDate(e.target.value)}></input> 
            <input type="number" value={uamount} onChange={(e)=>setUAmount(e.target.value)}></input> 
            <button onClick={()=>handleSave(item.id)}>Save</button>
            </div>:<div><p>Date: {item.date.slice(0,10)} — Amount: ₹{item.amount}</p>
            <button onClick={()=>handleEdit(item)}>Edit</button> 
            <button onClick={()=>handleDelete(item.id)}>Delete</button>
            </div>}
           
            
          </li>
        ))}
      </ul>

      <p>Total amount:{total}</p>
    </div>
  );
}

export default IncomeReport;
