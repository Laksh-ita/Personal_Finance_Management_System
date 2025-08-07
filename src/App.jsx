// import { useEffect, useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import {props} from 'react'
// import Navabar from './navaber'
// import quizData from './quiz.json'





import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ExpenseTracer from './ExpenseTracer';
import IncomeReport from './IncomeReport';
import ExpenseReport from './ExpenseReport';

import Budget from './Budget';
import Signup from "./Signup";
import Login from "./Login";

function App() {
  return (
    <Router>
      <nav className="p-4 flex gap-4">
        <Link to="/signup">Sign up</Link>
        <Link to ="/login">Login</Link>
        <Link to="/">Dashboard</Link>
        <Link to="/report/income">Income Report</Link>
        <Link to="/report/expense">Expense Report</Link>
        <Link to="/report/budget">Budget</Link>
      </nav>
      <Routes>
        <Route path="/signup"  element={<Signup />} />
        <Route path="/login" element={<Login />}/>
        <Route path="/" element={<ExpenseTracer />} />
        <Route path="/report/income" element={<IncomeReport />} />
        <Route path="/report/expense" element={<ExpenseReport />} />
        <Route path="/report/budget"  element={<Budget />}/>
      </Routes>
    </Router>
  );
}

export default App;
