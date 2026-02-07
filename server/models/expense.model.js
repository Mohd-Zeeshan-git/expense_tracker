import mongoose from 'mongoose'

const expenseSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  amount: Number,
  category: String,
  paymentType: String,
  note: String,
  date: { type: Date, default: Date.now, index: true }
}, { timestamps: true })

// Indexing improves dashboard analytics performance
expenseSchema.index({ userId: 1, category: 1 })

export default mongoose.model('Expense', expenseSchema)

// import mongoose from 'mongoose'

// const expenseSchema = new mongoose.Schema({
//   userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
//   amount: Number,
//   category: String,
//   paymentType: String,
//   note: String,
//   date: { type: Date, default: Date.now }
// })

// // Indexing improves query speed for dashboard analytics
// expenseSchema.index({ userId: 1, date: -1, category: 1 })

// export default mongoose.model('Expense', expenseSchema)
