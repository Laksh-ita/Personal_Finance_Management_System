import axios from "axios"
import { useNavigate } from "react-router-dom"
import {useState} from 'react'

import "./Login.scss"
function Login({onLogin}){

const navigate =useNavigate()
const [email,setEmail]=useState("")
const [password,setPassword]=useState("")


const login=async()=>{
try{
   const res= await axios.post("http://localhost:3000/auth/login",{
        email:email,password:password
    })

    if(res.data.token){
         localStorage.setItem('token', res.data.token);
         onLogin()
    navigate("/")
    }else{
         console.error("Login failed: No token received");
         alert("Sign up, user does not exist ")
         navigate("/signup")
    }
   
}
catch(err){
    console.log(err)
    
}
}
    return(
        <>

        <div className="loginContainer">
        <div className="loginsecondContainer" >
           <span>
<label>Email: </label>
        <input value={email} onChange={(e)=>setEmail(e.target.value)} type="email"></input>
          </span>
       <span>
<label>Password: </label>
        <input value={password} onChange={(e)=>setPassword(e.target.value)} type="text" ></input> 
       </span>
        <button onClick={login}>Login</button>

      </div>
        </div>
       </>
    )
}

export default Login;