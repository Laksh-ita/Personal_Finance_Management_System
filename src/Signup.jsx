import axios from "axios";
import {useState,useEffect} from 'react';
import { useNavigate } from "react-router-dom";
import "./Signup.scss"

function Signup(){

    const navigate =useNavigate()
 const[form, setFrom]=useState({
    name:"",
    email:"",
    password:"",
    confirmPassword:""

  })

//   const signup= async(e)=>{
//     e.preventDefault()
// try{
//     await axios.post('http://localhost:3000/auth/signup',form);
//     alert("User Created")


// navigate("/login")
// }
// catch(err){
//     alert("Sign up failed")
//     console.log(err)
// }
//   }
const signup = async (e) => {
  e.preventDefault();

  const validationErrors = validate();

  if (Object.keys(validationErrors).length > 0) {
    setError(validationErrors);
    return;
  }

  try {
    await axios.post("http://localhost:3000/auth/signup", form);

    alert("User Created");
    navigate("/login");
  } catch (err) {
    alert("Sign up failed");
    console.log(err);
  }
};
  
  const [error,setError]=useState({})

  const handleChange=(e)=>{
    setFrom({...form,[e.target.name]:e.target.value})

    setError({...error,[e.target.name]:""})
  }

  const validate=()=>{
    const newErrors={}

    if (form.name.trim()==="") newErrors.name='Name is required'
    if (!form.email.includes("@")) newErrors.email="Email is invalid"


    if(form.password.length<6) newErrors.password=" password length is less than 6"

    if(form.password!==form.confirmPassword) newErrors.confirmPassword="passwords do not match"
return newErrors
  }

  

  
return(
  <>
 <div className="signupContainer">
<form className="secondContainer" onSubmit={signup}>
  <label>Name: </label>
<input name="name" value={form.name} onChange={handleChange}  type="text" required></input>
<p>{error.name}</p>
<label>Email: </label>
<input name="email" value={form.email} onChange={handleChange}  type="email" required></input>
<p>{error.email}</p>

<label>Password: </label>
<input name="password" value={form.password} onChange={handleChange}  type="text" required></input>
<p>{error.password}</p>
<label>Confirm Password: </label>
<input name="confirmPassword" value={form.confirmPassword} onChange={handleChange}  type="text" required></input>
<p>{error.confirmPassword}</p>
<button>Sign Up</button>
 </form>
 </div>
  </>
)


}

export default Signup;