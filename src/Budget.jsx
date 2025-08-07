import axios from "axios"
import { useEffect, useState } from "react"
function Budget(){

    const [month,setMonth]=useState(new Date().getMonth()+1)
    const [year,setYear]=useState(new Date().getFullYear())
    const [category,setCategory]=useState("food")
    const [amount,setAmount]=useState("0")
    const [data,setData]=useState([])


const fetchBugetList=()=>{
    axios.get(`http://localhost:3000/budget/list/${month}/${year}`)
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
    amount:amount,

})}
catch(err){
console.log(err)
}
    }
    return(
        <>
        Budget
        <div>
       <select value={category} onChange={(e)=> setCategory(e.target.value)}>
        <option value="food">Food</option>
         <option value="travel">Travel</option>
          <option value="shopping">Shopping</option>
           <option value="others">Others</option>
       </select>

       <input value={amount} type="number" onChange={(e)=>setAmount(e.target.value)} />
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
    <td>{item.category}</td>
    <td>₹{item.budgeted.toLocaleString()}</td>
    <td>₹{item.spent.toLocaleString()}</td>
    <td style={{ color: item.remaining < 0 ? "red" : "green" }}>
      ₹{item.remaining.toLocaleString()}
    </td>
  </tr>
))}

  
  </tbody>
</table>

        </>
    )
}

export default Budget