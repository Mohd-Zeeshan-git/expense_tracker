import cron from 'node-cron'
import Expense from '../models/expense.model.js'
import User from '../models/user.model.js'

// Runs daily at midnight
cron.schedule('0 0 * * *', async () => {
  const users = await User.find()

  for (const user of users) {
    const expenses = await Expense.find({ userId: user._id })
    const total = expenses.reduce((s, e) => s + e.amount, 0)

    if (total >= user.budget.monthly * 0.8) {
      console.log(`⚠ Budget alert for ${user.email}`)
    }
  }
})
