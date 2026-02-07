import Expense from '../models/expense.model.js'

export const categoryAnalytics = async (req, res) => {
  const data = await Expense.aggregate([
    { $match: { userId: req.userId } },
    { $group: { _id: '$category', total: { $sum: '$amount' } } }
  ])
  res.json(data)
}

export const monthlyAnalytics = async (req, res) => {
  const data = await Expense.aggregate([
    { $match: { userId: req.userId } },
    {
      $group: {
        _id: { $month: '$date' },
        total: { $sum: '$amount' }
      }
    }
  ])
  res.json(data)
}
