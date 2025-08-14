// import { useEffect, useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import {props} from 'react'
// import Navabar from './navaber'
// import quizData from './quiz.json'




import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate} from "react-router-dom";
import ExpenseTracer from './ExpenseTracer';
import IncomeReport from './IncomeReport';
import ExpenseReport from './ExpenseReport';

import Charts from './Charts';

import Budget from './Budget';
import Signup from "./Signup";
import Login from "./Login";


import "./App.scss"
function App() {
  const navigate=useNavigate();

const [loggedin,setLoggedin]=useState(!!localStorage.getItem("token"));

const handleLogout=()=>{
  localStorage.removeItem("token")
  setLoggedin(false);
  navigate("/login")
  
}


  return (
    <>
      <nav className="p-4 flex gap-4">

         <div className="navabarPrivateLink">
        <Link to="/">Dashboard</Link>
        <Link to="/report/income">Income Report</Link>
        <Link to="/report/expense">Expense Report</Link>
        {/* <Link to="/report/budget">Budget</Link> */}
        <Link to="/charts">Charts</Link>
</div>
{ !loggedin &&
<div className="navabarPublicLinks">
       <Link to="/signup">Sign up</Link>
        <Link to ="/login">Login</Link>

        </div>}

        {loggedin && <button onClick={handleLogout}>Logout</button>}
      </nav>
      <Routes>
        <Route path="/signup"  element={<Signup />} />
        <Route path="/login" element={<Login onLogin={() => setLoggedin(true)}/>}/>
        <Route path="/" element={<ExpenseTracer />} />
        <Route path="/report/income" element={<IncomeReport />} />
        <Route path="/report/expense" element={<ExpenseReport />} />
        {/* <Route path="/report/budget"  element={<Budget />}/> */}
        <Route path="/charts" element={<Charts /> }/>
      </Routes>
   </>
  );
}

// export default App;

export default function Root(){
  return(
    <Router>
      <Routes>
        <Route path="/*" element={<App />}></Route>
      </Routes>
    </Router>
  )
}
