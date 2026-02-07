import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

import BudgetCard from '../components/BudgetCard'
import BudgetForm from '../components/BudgetForm'
import ExpenseForm from '../components/ExpenseForm'
import ExpenseList from '../components/ExpenseList'
import Navbar from '../components/Navbar'
import ReminderBanner from '../components/ReminderBanner'
import SpendingSummary from '../components/SpendingSummary'
import StatCard from '../components/StatCard'

import CategoryPieChart from '../components/charts/CategoryPieChart'
import MonthlyBarChart from '../components/charts/MonthlyBarChart'

import { useExpenses } from '../hooks/useExpenses'
import {
    getCategoryAnalytics,
    getMonthlyAnalytics
} from '../services/analytics.service'
import { getBudgetStatus } from '../services/budget.service'

import Loader from '../components/Loader'

export default function Dashboard() {
  // Expenses hook (real MongoDB data)
  const { expenses, setExpenses, loading } = useExpenses()

  // Budget & analytics state
  const [budget, setBudget] = useState(null)
  const [categoryData, setCategoryData] = useState([])
  const [monthlyData, setMonthlyData] = useState([])

  // Fetch dashboard-related data
  const loadDashboard = async () => {
    const budgetRes = await getBudgetStatus()
    const categoryRes = await getCategoryAnalytics()
    const monthlyRes = await getMonthlyAnalytics()

    setBudget(budgetRes.data)
    setCategoryData(categoryRes.data)
    setMonthlyData(monthlyRes.data)
  }

  useEffect(() => {
    loadDashboard()
  }, [])

  if (loading || !budget) {
    return <Loader text="Loading dashboard..." />
  }

  // Total expense calculation
  const totalSpent = expenses.reduce(
    (sum, e) => sum + Number(e.amount),
    0
  )

  const isNearLimit =
    budget.spent >= budget.budget.monthly * 0.8

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Top Navigation */}
      <Navbar />

      {/* Overspending Alert */}
      {isNearLimit && (
        <div className="p-4">
          <ReminderBanner message="You are close to exceeding your monthly budget!" />
        </div>
      )}

      {/* Top Stats */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Total Spent" value={`₹${totalSpent}`} />
        <StatCard title="Transactions" value={expenses.length} />
        <StatCard title="Status" value="Active" />
      </div>

      {/* Budget Section */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <BudgetCard
          budget={budget.budget.monthly}
          spent={budget.spent}
          remaining={budget.remaining}
        />
        <BudgetForm refresh={loadDashboard} />
      </div>

      {/* Expense Section */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <ExpenseForm setExpenses={setExpenses} />
        <ExpenseList
          expenses={expenses}
          setExpenses={setExpenses}
        />
      </div>

      {/* Analytics Section */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <CategoryPieChart data={categoryData} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <MonthlyBarChart data={monthlyData} />
        </motion.div>
      </div>

      {/* Spending Summary */}
      <div className="p-4">
        <SpendingSummary expenses={expenses} />
      </div>
    </div>
  )
}
