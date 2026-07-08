function Summary({ expenses }) {

  const total = expenses.reduce((sum, expense) => {
    return sum + expense.amount;
  }, 0);

  return (
    <div>
      <h2>Total Expense : ₹{total}</h2>
    </div>
  );
}

export default Summary;