import axios from "axios"
import { useEffect, useState } from "react"
import "./Budget.scss"
function Budget(){

  
  const [update,setUpdate]=useState("false")
    const token = localStorage.getItem("token");

    const [month,setMonth]=useState(new Date().getMonth()+1)
    const [year,setYear]=useState(new Date().getFullYear())
    const [category,setCategory]=useState("food")
    const [amount,setAmount]=useState("0")
    const [data,setData]=useState([])
    const [editId,setEditId]=useState()
    const [uamount,setUamount]=useState("")



const fetchBugetList=()=>{
    axios.get(`http://localhost:3000/budget/list/${month}/${year}`, {
headers:{
  Authorization:`Bearer ${token}`
}
  })
    .then(res=>setData(res.data))
    .catch(err=> console.log(err))
}

useEffect(()=>{
    fetchBugetList()
})


    const handleAdd=async()=>{
        try{
await axios.post('http://localhost:3000/budget/insert',{
    category:category,
    month:month,
    year:year,
    amount:Number(amount),

}, {
headers:{
  Authorization:`Bearer ${token}`
}
  })}
catch(err){
console.log(err)
}
    }

const handleEdit=(item)=>{
  setEditId(item.id);
setUamount(item.budgeted);
}
const handleSave=async(item)=>{

try{
  await axios.put(`http://localhost:3000/budget/update/${item.category}`,{
  amount:Number(uamount)},
   {
headers:{
  Authorization:`Bearer ${token}`
}
  }
  )

  setEditId(null)
}
catch(err){
  console.log(err)
}
}

    return(
        <>
        Budget
        <div className="container">
<div>
        <div className="sort">
          <div>
       <select value={category} onChange={(e)=> setCategory(e.target.value)}>
        <option value="food">Food</option>
         <option value="travel">Travel</option>
          <option value="shopping">Shopping</option>
           <option value="others">Others</option>
       </select>

       
       
    <input value={amount} type="number" onChange={(e)=>setAmount(e.target.value)} />
      </div>
      
       <button onClick={handleAdd}>Add</button>
       </div>


       <table>
  <thead>
    <tr>
      <th>Category</th>
      <th>Budgeted</th>
      <th>Spent</th>
      <th>Remaining</th>
    </tr>
  </thead>
  <tbody>
   {data.map((item, index) => (





  <tr key={`${item.category}-${index}`}>
  {/* {editId === item.id ? (
    <>
      <td>
        <input
          value={uamount || ""}
          onChange={(e) => setUamount(e.target.value)}
        />
      </td>
      <td>
        <button onClick={() => handleSave(item)}>Save</button>
      </td>
    </>
  ) : ( */}
    {/* <> */}
      <td>{item.category}</td>
      <td>₹{item.budgeted.toLocaleString()}</td>
      <td>₹{item.spent.toLocaleString()}</td>
      <td style={{ color: item.remaining < 0 ? "red" : "green" }}>
        ₹{item.remaining.toLocaleString()}
      </td>
      {/* <td>
        <button onClick={() => handleEdit(item)}>Update</button>
      </td>
    </>
  )} */}
</tr>
   ))}

  
  </tbody>
</table>
</div>
</div>
        </>
    )
}

export default Budget