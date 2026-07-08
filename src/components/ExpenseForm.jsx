import { useState } from "react";

function ExpenseForm({ addExpense }) {

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newExpense = {
      id: Date.now(),
      title,
      amount: Number(amount),
    };

    addExpense(newExpense);

    setTitle("");
    setAmount("");
  }

  return (
    <form onSubmit={handleSubmit}>

      <h2>Add New Expense</h2>

      <input
        type="text"
        placeholder="Expense Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <br /><br />

      <button type="submit">
        Add Expense
      </button>

    </form>
  );
}

export default ExpenseForm;