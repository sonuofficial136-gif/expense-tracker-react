import ExpenseList from "./components/ExpenseList";
import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Summary from "./components/Summary";
import ExpenseForm from "./components/ExpenseForm";

function App() {

  const [expenses, setExpenses] = useState([]);

function addExpense(expense) {
  setExpenses((prevExpenses) => [...prevExpenses, expense]);
}

  return (
    <div>
      <Navbar />
      <Summary expenses={expenses} />
      <ExpenseForm addExpense={addExpense} />

      <ExpenseList expenses={expenses} />

    </div>
  );
}

export default App;