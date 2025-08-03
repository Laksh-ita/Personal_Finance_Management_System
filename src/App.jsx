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

function App() {
  return (
    <Router>
      <nav className="p-4 flex gap-4">
        <Link to="/">Dashboard</Link>
        <Link to="/report/income">Income Report</Link>
        <Link to="/report/expense">Expense Report</Link>
      </nav>
      <Routes>
        <Route path="/" element={<ExpenseTracer />} />
        <Route path="/report/income" element={<IncomeReport />} />
        <Route path="/report/expense" element={<ExpenseReport />} />
      </Routes>
    </Router>
  );
}

export default App;
