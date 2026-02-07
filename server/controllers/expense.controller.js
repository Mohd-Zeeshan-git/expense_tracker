import Expense from '../models/expense.model.js'

export const addExpense = async (req, res) => {
  const expense = await Expense.create({
    ...req.body,
    userId: req.userId
  })
  res.status(201).json(expense)
}

export const getExpenses = async (req, res) => {
  const expenses = await Expense.find({ userId: req.userId })
    .sort({ date: -1 })
  res.json(expenses)
}

export const deleteExpense = async (req, res) => {
  await Expense.findOneAndDelete({
    _id: req.params.id,
    userId: req.userId
  })
  res.json({ message: 'Expense deleted' })
}

// import Expense from '../models/Expense.js'

// export const addExpense = async (req, res) => {
//   const expense = await Expense.create({
//     ...req.body,
//     userId: req.userId
//   })

//   // Optimistic UI update for instant feedback before server confirmation
//   res.json(expense)
// }

// export const getExpenses = async (req, res) => {
//   const expenses = await Expense.find({ userId: req.userId })
//     .sort({ date: -1 })

//   res.json(expenses)
// }


// // Group expenses by category
// Expense.aggregate([
//   { $match: { userId: req.userId } },
//   {
//     $group: {
//       _id: '$category',
//       total: { $sum: '$amount' }
//     }
//   }
// ])
