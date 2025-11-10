import { useState } from "react";
import ExpenseList from "./Components/ExpenseList";

function App() {
  const [expenses, setExpenses] = useState([
    { id: 1, description: 'aaa', amount: 10, category: 'Utilites'},
    { id: 2, description: 'bbb', amount: 10, category: 'Utilites'},
    { id: 3, description: 'ccc', amount: 10, category: 'Utilites'},
    { id: 4, description: 'ddd', amount: 10, category: 'Utilites'}
  ]);

  return (
    <div>
      <ExpenseList expenses={expenses} onDelete={(id) => setExpenses(expenses.filter(e => e.id !== id))}  />
    </div>
  );
}

export default App;