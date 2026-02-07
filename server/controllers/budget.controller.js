import Expense from '../models/expense.model.js'
import User from '../models/user.model.js'

export const setBudget = async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.userId,
    { budget: req.body },
    { new: true }
  )
  res.json(user.budget)
}

export const budgetStatus = async (req, res) => {
  const user = await User.findById(req.userId)
  const expenses = await Expense.find({ userId: req.userId })

  const spent = expenses.reduce((s, e) => s + e.amount, 0)

  res.json({
    budget: user.budget,
    spent,
    remaining: user.budget.monthly - spent
  })
}
