import { useState } from 'react';

function ExpenseReport() {
  const [sortType, setSortType] = useState("none");

  const data = JSON.parse(localStorage.getItem("expenseList")) || [];
return (
    <div>
      <h2>📉 Expense Report</h2>
      {/* <label>Sort By: </label>
      <select onChange={(e) => setSortType(e.target.value)} value={sortType}>
        <option value="none">None</option>
        <option value="amount">Amount</option>
        <option value="date">Date</option>
      </select> */}

      <ul>
        {data.map((item, i) => (
          <li key={i}>
            Date: {item.date} — Amount: ₹{item.amount} — Type: {item.type}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpenseReport;