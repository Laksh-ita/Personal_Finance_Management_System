import axios from "axios";
import { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";

import "./Charts.scss"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);
function Charts(){


const token =localStorage.getItem("token")
    const [income ,setIncome] =useState(0);
    const [expense,setExpense]=useState(0)
const [month,setMonth]=useState("1")
const [year,setYear]=useState("2026")
const type="all";

    useEffect(()=>{
        axios.get(`http://localhost:3000/income/total/${month}/${year}`,{
            headers:{
                Authorization: `Bearer ${token}`
            }
        })
        .then(res=>setIncome(res.data[0].total))
        .catch(err=>console.log(err))
    })

     useEffect(()=>{
        axios.get(`http://localhost:3000/expense/total/${type}/${month}/${year}`,{
            headers:{
                Authorization: `Bearer ${token}`
            }
        })
        .then(res=>setExpense(res.data[0].total))
        .catch(err=>console.log(err))
    })

    const data={
        labels:['Income','Expense'],
        datasets:[
            {
                label: 'Amount',
                data:[income,expense],
                backgroundColor:["#22c55e", "#ff6384"]
            }
        ]
    }

    return(

        <>
        <div className="chart-container">

            <div className="chart-input">
            <div>
        <label>Month: </label>
<select value={month} onChange={e=>setMonth(e.target.value)}>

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
</div>
 <div style={{ width: "500px",height:"400px", marginTop: "20px" }}>
        <Bar data={data} />
      </div>
</div>

        </>
    )


}

export default Charts;