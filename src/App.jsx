import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const fetchExpenses = async () => {
    const res = await fetch("http://localhost:5000/api/expenses");
    const data = await res.json();
    setExpenses(data);
  };

  const addExpense = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/expenses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        amount: Number(amount),
        category,
      }),
    });

    setTitle("");
    setAmount("");
    setCategory("");
    fetchExpenses();
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
  <div className="container">
    <h2>Expense Tracker</h2>

    <form onSubmit={addExpense}>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Amount"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <input
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <button type="submit">Add Expense</button>
    </form>

    <hr />

    {expenses.map((exp) => (
      <div key={exp._id} className="expense">
        <span>{exp.title} ({exp.category})</span>
        <strong>₹{exp.amount}</strong>
      </div>
    ))}
  </div>
);

}

export default App;
