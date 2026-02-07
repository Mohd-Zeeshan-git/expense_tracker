export default function BudgetCard({ budget, spent, remaining }) {
  const percent = Math.round((spent / budget) * 100)

  return (
    <div className={`p-4 rounded-xl shadow ${
      percent >= 80 ? 'bg-red-100' : 'bg-green-100'
    }`}>
      <p>Total: ₹{budget}</p>
      <p>Spent: ₹{spent}</p>
      <p>Remaining: ₹{remaining}</p>
      {percent >= 80 && <p className="font-bold">⚠ Budget Warning</p>}
    </div>
  )
}
