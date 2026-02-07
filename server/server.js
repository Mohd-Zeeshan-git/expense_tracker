import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import connectDB from './config/db.js'
import errorHandler from './middleware/error.middleware.js'

import analyticsRoutes from './routes/analytics.routes.js'
import authRoutes from './routes/auth.route.js'
import budgetRoutes from './routes/budget.routes.js'
import expenseRoutes from './routes/expense.route.js'

dotenv.config()
connectDB()

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/expenses', expenseRoutes)
app.use('/api/budget', budgetRoutes)
app.use('/api/expenses/analytics', analyticsRoutes)

app.use(errorHandler)

app.listen(process.env.PORT, () =>
  console.log(`🚀 Server running on port ${process.env.PORT}`)
)
