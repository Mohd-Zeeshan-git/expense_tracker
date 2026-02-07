import { useState } from 'react'
// import toast from 'react-hot-toast'
import { addExpense } from '../services/expense.service.js'

export default function ExpenseForm({ setExpenses }) {
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')
  const [paymentType, setPaymentType] = useState('Cash')
  const [note, setNote] = useState('')
  const [date, setDate] = useState(
    new Date().toISOString().split('T')[0]
  )

  const submit = async () => {
    try {
      const res = await addExpense({
        amount,
        category,
        paymentType,
        note,
        date
      })

      setExpenses(prev => [res.data, ...prev])
    //   toast.success('Expense added')
      setAmount('')
      setNote('')
    } catch (err) {
      alert('Failed to add expense',err)
    }
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <input className="input mb-2"
        placeholder="Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />

      <input className="input mb-2"
        type="date"
        value={date}
        onChange={e => setDate(e.target.value)}
      />

      <select className="input mb-2"
        onChange={e => setCategory(e.target.value)}>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Rent</option>
      </select>

      <select className="input mb-2"
        onChange={e => setPaymentType(e.target.value)}>
        <option>Cash</option>
        <option>UPI</option>
        <option>Card</option>
      </select>

      <textarea
        className="input mb-2"
        placeholder="Notes (optional)"
        value={note}
        onChange={e => setNote(e.target.value)}
      />

      <button className="btn" onClick={submit}>
        Add Expense
      </button>
    </div>
  )
}

// import { useState } from 'react'
// import { addExpense } from '../services/expense.service'

// export default function ExpenseForm({ setExpenses }) {
//   const [amount, setAmount] = useState('')
//   const [category, setCategory] = useState('Food')

//   const submit = async () => {
//     const res = await addExpense({ amount, category })
//     setExpenses(prev => [res.data, ...prev])
//     setAmount('')
//   }

//   return (
//     <div className="bg-white p-4 rounded-xl shadow">
//       <input className="input mb-2"
//         value={amount}
//         onChange={e => setAmount(e.target.value)}
//         placeholder="Amount"
//       />
//       <select className="input mb-2"
//         onChange={e => setCategory(e.target.value)}>
//         <option>Food</option>
//         <option>Travel</option>
//         <option>Shopping</option>
//       </select>
//       <button className="btn" onClick={submit}>Add</button>
//     </div>
//   )
// }
