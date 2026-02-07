import { deleteExpense } from '../services/expense.service'

export default function ExpenseList({ expenses, setExpenses }) {
  const remove = async (id) => {
    await deleteExpense(id)
    setExpenses(prev => prev.filter(e => e._id !== id))
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      {expenses.map(e => (
        <div key={e._id} className="flex justify-between py-2">
          <span>{e.category}</span>
          <span>₹{e.amount}</span>
          <button onClick={() => remove(e._id)}>❌</button>
        </div>
      ))}
    </div>
  )
}
