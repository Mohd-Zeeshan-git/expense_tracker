export default function SpendingSummary({ expenses }) {
  const today = new Date().toISOString().split('T')[0]

  const todaySpent = expenses
    .filter(e => e.date?.startsWith(today))
    .reduce((s, e) => s + e.amount, 0)

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h3 className="font-semibold mb-2">Spending Summary</h3>
      <p>Today: ₹{todaySpent}</p>
      <p>Total Entries: {expenses.length}</p>
    </div>
  )
}
