import { useState } from 'react';
// import { useLocation } from 'react-router-dom';

function IncomeReport() {
  const [sortType, setSortType] = useState("none");

  // Example dummy data - replace with context or props if needed
  const data = JSON.parse(localStorage.getItem("incomeList")) || [];

  const sortedData = [...data].sort((a, b) => {
    if (sortType === "amount") return b.amount - a.amount;
    if (sortType === "date") return new Date(b.date) - new Date(a.date);
    return 0;
  });

  return (
    <div>
      {/* <h2>📈 Income Report</h2>
      <label>Sort By: </label>
      <select onChange={(e) => setSortType(e.target.value)} value={sortType}>
        <option value="none">None</option>
        <option value="amount">Amount</option>
        <option value="date">Date</option>
      </select> */}

      <ul>
        {data.map((item, i) => (
          <li key={i}>Date: {item.date} — Amount: ₹{item.amount}</li>
        ))}
      </ul>
    </div>
  );
}

export default IncomeReport;
