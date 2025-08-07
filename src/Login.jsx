import axios from "axios"
import { useNavigate } from "react-router-dom"
import {useState} from 'react'
function Login(){

const navigate =useNavigate()
const [email,setEmail]=useState("")
const [password,setPassword]=useState("")


const login=async()=>{
try{
   const res= await axios.post("http://localhost:3000/login",{
        email:email,password:password
    })
    localStorage.setItem('token', res.data.token);
navigate("/")
}
catch(err){
    console.log(err)
}
}
    return(
        <>
<label>Email: </label>
        <input value={email} onChange={(e)=>setEmail(e.target.value)}></input>
<label>Password: </label>
        <input value={password} onChange={(e)=>setPassword(e.target.value)}></input>
        <button onClick={login}>Login</button>
       </>
    )
}

export default Login;